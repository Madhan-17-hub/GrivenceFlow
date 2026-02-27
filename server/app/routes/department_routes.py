from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from typing import List, Optional
from app.database import get_session
from app.models import Complaint, ComplaintRead, ComplaintStatus, User, Role, UserRead
from app.routes.auth import get_current_user

router = APIRouter()

@router.get("/complaints", response_model=List[ComplaintRead])
async def read_department_complaints(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
    status: Optional[ComplaintStatus] = None,
    priority: Optional[str] = None
):
    """
    Get all complaints assigned to the officer's department.
    """
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
        raise HTTPException(status_code=403, detail="Access restricted to Department Officers")
    
    # For Officers, department is mandatory. For Admins, beneficial but if missing, they just see nothing.
    if current_user.role == Role.OFFICER and not current_user.department:
        raise HTTPException(status_code=403, detail="Officer must have a department assigned")

    query = select(Complaint).where(Complaint.sector == current_user.department)

    if status:
        query = query.where(Complaint.status == status)
    
    if priority:
        query = query.where(Complaint.priority == priority)

    query = query.order_by(Complaint.created_at.desc())
    complaints = session.exec(query).all()
    return complaints

@router.patch("/complaints/{complaint_id}/status", response_model=ComplaintRead)
async def update_complaint_status(
    complaint_id: int,
    status: ComplaintStatus,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update status of a complaint (Officer can only update their department's complaints).
    """
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
        raise HTTPException(status_code=403, detail="Access restricted to Department Officers")

    complaint = session.get(Complaint, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")

    if complaint.sector != current_user.department:
         raise HTTPException(status_code=403, detail="Cannot update complaints from other departments")

    complaint.status = status
    session.add(complaint)
    session.commit()
    session.refresh(complaint)
    return complaint

from app.models import MasterTicket, MasterTicketRead
from sqlalchemy import func

@router.get("/master-tickets", response_model=List[MasterTicketRead])
async def read_department_master_tickets(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
    status: Optional[ComplaintStatus] = None
):
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
        raise HTTPException(status_code=403, detail="Access restricted to Department Officers")

    # Join with User to get assigned worker details
    query = select(MasterTicket, User.full_name).outerjoin(User, MasterTicket.assigned_worker_id == User.id).where(MasterTicket.department == current_user.department)
    if status:
        query = query.where(MasterTicket.status == status)
    
    query = query.order_by(MasterTicket.updated_at.desc())
    results = session.exec(query).all()
    
    final_result = []
    for m, worker_name in results:
        # Count complaints
        count = session.exec(select(func.count(Complaint.id)).where(Complaint.master_ticket_id == m.id)).one()
        
        m_read = MasterTicketRead(
            id=m.id,
            department=m.department,
            priority=m.priority,
            status=m.status,
            location=m.location,
            latitude=m.latitude,
            longitude=m.longitude,
            created_at=m.created_at,
            updated_at=m.updated_at,
            complaint_count=count,
            assigned_worker_id=m.assigned_worker_id,
            assigned_worker_name=worker_name
        )
        final_result.append(m_read)
    return final_result

@router.get("/master-tickets/{master_id}/complaints", response_model=List[ComplaintRead])
async def read_master_ticket_complaints(
    master_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if current_user.role != Role.OFFICER:
         raise HTTPException(status_code=403, detail="Access restricted")
         
    complaints = session.exec(select(Complaint).where(Complaint.master_ticket_id == master_id).order_by(Complaint.created_at.desc())).all()
    return complaints

@router.patch("/master-tickets/{master_id}/status", response_model=MasterTicketRead)
async def update_master_ticket_status(
    master_id: int,
    status: ComplaintStatus,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
        raise HTTPException(status_code=403, detail="Access restricted")

    master = session.get(MasterTicket, master_id)
    if not master:
        raise HTTPException(status_code=404, detail="Master Ticket not found")
    
    if master.department != current_user.department:
         raise HTTPException(status_code=403, detail="Cannot update from other departments")

    master.status = status
    session.add(master)
    session.commit()
    session.refresh(master)
    
    return MasterTicketRead(
        id=master.id,
        department=master.department,
        priority=master.priority,
        status=master.status,
        location=master.location,
        latitude=master.latitude,
        longitude=master.longitude,
        created_at=master.created_at,
        updated_at=master.updated_at,
        complaint_count=count
    )

from app.schemas import WorkerAssignRequest, WorkerCreate
from datetime import datetime

@router.get("/workers", response_model=List[UserRead])
def get_department_workers(
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    # Only Officers/Admins can list workers
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    query = select(User).where(User.role == Role.WORKER)
    
    # If Department Admin (OFFICER), filter by their department
    if current_user.role == Role.OFFICER and current_user.department:
        query = query.where(User.department == current_user.department)
        
    workers = session.exec(query).all()
    return workers

from app.auth import get_password_hash
from app.email_utils import send_worker_welcome_email

@router.post("/workers", response_model=UserRead)
def create_worker(
    worker_in: WorkerCreate,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != Role.OFFICER:
        raise HTTPException(status_code=403, detail="Only Department Officers can create workers")
        
    if not current_user.department:
        raise HTTPException(status_code=400, detail="Officer has no department assigned")

    # Check existing user
    existing_user = session.exec(select(User).where(User.email == worker_in.email)).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="User with this email already exists")

    new_worker = User(
        email=worker_in.email,
        full_name=worker_in.full_name,
        password_hash=get_password_hash(worker_in.password),
        mobile_number=worker_in.mobile_number,
        role=Role.WORKER,
        department=current_user.department, # Enforce same department
        is_active=True,
        is_available=True
    )
    
    session.add(new_worker)
    session.commit()
    session.refresh(new_worker)
    
    # Send Welcome Email
    send_worker_welcome_email(new_worker.email, new_worker.full_name, worker_in.password)
    
    return new_worker

@router.delete("/workers/{worker_id}")
def delete_worker(
    worker_id: int,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != Role.OFFICER:
        raise HTTPException(status_code=403, detail="Only Department Officers can delete workers")

    worker = session.get(User, worker_id)
    if not worker:
        raise HTTPException(status_code=404, detail="Worker not found")
        
    # Security check: Ensure worker belongs to same department
    if worker.department != current_user.department:
        raise HTTPException(status_code=403, detail="Cannot delete worker from another department")
        
    session.delete(worker)
    session.commit()
    return {"message": "Worker deleted successfully"}

@router.put("/master-tickets/{ticket_id}/assign", response_model=MasterTicketRead)
def assign_worker(
    ticket_id: int,
    assign_req: WorkerAssignRequest,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    ticket = session.get(MasterTicket, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
        
    # Check department match
    if current_user.role == Role.OFFICER and ticket.department != current_user.department:
         raise HTTPException(status_code=403, detail="Cannot assign tickets from another department")

    # Verify Worker
    worker = session.get(User, assign_req.worker_id)
    if not worker or worker.role != Role.WORKER:
        raise HTTPException(status_code=400, detail="Invalid worker")
        
    if worker.department != ticket.department:
         raise HTTPException(status_code=400, detail="Worker belongs to different department")

    ticket.assigned_worker_id = worker.id
    ticket.status = ComplaintStatus.ASSIGNED_TO_WORKER
    ticket.updated_at = datetime.utcnow()
    
    session.add(ticket)
    session.commit()
    session.refresh(ticket)
    
    # Return read model
    count = session.exec(select(func.count(Complaint.id)).where(Complaint.master_ticket_id == ticket.id)).one()
    
    return MasterTicketRead(
        id=ticket.id,
        department=ticket.department,
        priority=ticket.priority,
        status=ticket.status,
        location=ticket.location,
        latitude=ticket.latitude,
        longitude=ticket.longitude,
        created_at=ticket.created_at,
        updated_at=ticket.updated_at,
        complaint_count=count
    )
