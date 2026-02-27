from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import List
from datetime import datetime
import json
from app.database import get_session
from app.models import MasterTicket, MasterTicketRead, Role, ComplaintStatus, User
from app.deps import get_current_user
from app.schemas import WorkerUpdateStatusRequest

router = APIRouter()

@router.get("/tickets", response_model=List[MasterTicketRead])
def get_my_tickets(
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != Role.WORKER:
        raise HTTPException(status_code=403, detail="Not a worker")
        
    # Get assigned Master Tickets
    tickets = session.exec(
        select(MasterTicket)
        .where(MasterTicket.assigned_worker_id == current_user.id)
        .order_by(MasterTicket.priority.desc(), MasterTicket.updated_at.desc())
    ).all()
    
    return tickets

@router.put("/tickets/{ticket_id}/status", response_model=MasterTicketRead)
def update_ticket_status(
    ticket_id: int,
    status_req: WorkerUpdateStatusRequest,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != Role.WORKER:
        raise HTTPException(status_code=403, detail="Not a worker")
        
    ticket = session.get(MasterTicket, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
        
    if ticket.assigned_worker_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not your ticket")
        
    # Logic for status transition
    new_status = status_req.status
    
    if new_status == ComplaintStatus.WORK_IN_PROGRESS:
        ticket.status = ComplaintStatus.WORK_IN_PROGRESS
        ticket.work_started_at = datetime.utcnow()
        
    elif new_status == ComplaintStatus.WORK_COMPLETED:
        ticket.status = ComplaintStatus.WORK_COMPLETED
        ticket.work_completed_at = datetime.utcnow()
        if status_req.completion_images:
            ticket.completion_images = json.dumps(status_req.completion_images)
            
    else:
        raise HTTPException(status_code=400, detail="Invalid status for worker")
        
    ticket.updated_at = datetime.utcnow()
    session.add(ticket)
    session.commit()
    session.refresh(ticket)
    return ticket

from app.models import Complaint, ComplaintRead

@router.get("/tickets/{ticket_id}/complaints", response_model=List[ComplaintRead])
def get_ticket_complaints(
    ticket_id: int,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != Role.WORKER:
        raise HTTPException(status_code=403, detail="Not a worker")

    ticket = session.get(MasterTicket, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    if ticket.assigned_worker_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not your ticket")

    complaints = session.exec(select(Complaint).where(Complaint.master_ticket_id == ticket_id)).all()
    return complaints
