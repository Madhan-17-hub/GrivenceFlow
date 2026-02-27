from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from typing import List, Optional
from app.database import get_session
from app.models import Complaint, ComplaintRead, ComplaintStatus, User, Role, Sector, Priority
from app.routes.auth import get_current_user

router = APIRouter()

def get_admin_user(current_user: User = Depends(get_current_user)):
    if current_user.role != Role.ADMIN:
        raise HTTPException(status_code=403, detail="Access restricted to Master Admins")
    return current_user

@router.get("/complaints", response_model=List[ComplaintRead])
async def read_admin_complaints(
    session: Session = Depends(get_session),
    admin: User = Depends(get_admin_user),
    status: Optional[ComplaintStatus] = None,
    priority: Optional[Priority] = None,
    department: Optional[Sector] = None,
    skip: int = 0,
    limit: int = 100
):
    """
    Get all complaints with optional filters.
    """
    query = select(Complaint)

    if status:
        query = query.where(Complaint.status == status)
    
    if priority:
        query = query.where(Complaint.priority == priority)
        
    if department:
        query = query.where(Complaint.sector == department)

    query = query.offset(skip).limit(limit).order_by(Complaint.created_at.desc())
    complaints = session.exec(query).all()
    return complaints

@router.put("/complaints/{complaint_id}/override", response_model=ComplaintRead)
async def override_complaint(
    complaint_id: int,
    department: Optional[Sector] = Query(None),
    priority: Optional[Priority] = Query(None),
    status: Optional[ComplaintStatus] = Query(None),
    session: Session = Depends(get_session),
    admin: User = Depends(get_admin_user)
):
    """
    Admin override for department, priority, or status.
    """
    complaint = session.get(Complaint, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")

    if department:
        complaint.sector = department
    if priority:
        complaint.priority = priority
    if status:
        complaint.status = status
        
    session.add(complaint)
    session.commit()
    session.refresh(complaint)
    return complaint

@router.get("/users", response_model=List[User])
async def read_users(
    session: Session = Depends(get_session),
    admin: User = Depends(get_admin_user),
    skip: int = 0,
    limit: int = 100
):
    query = select(User).offset(skip).limit(limit)
    users = session.exec(query).all()
    return users
