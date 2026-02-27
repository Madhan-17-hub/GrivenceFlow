from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlmodel import Session, select
from app.database import get_session
from app.models import Complaint, ComplaintRead, User, Sector, Priority, ComplaintStatus, Role, MasterTicket
from datetime import datetime
from app.deps import get_current_user
from app.services.gemini_analyzer import analyze_complaint
import shutil
import os
import uuid

from app.utils.geo import haversine_distance

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/", response_model=ComplaintRead, status_code=status.HTTP_201_CREATED)
async def create_complaint(
    name: str = Form(...),
    description: str = Form(...),
    location: Optional[str] = Form(None), # Address
    latitude: Optional[float] = Form(None),
    longitude: Optional[float] = Form(None),
    sector: Optional[str] = Form(None), # User override
    image: Optional[UploadFile] = File(None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    try:
        # 1. Handle Image Upload
        image_url = None
        file_path = None
        if image:
            # Generate unique filename
            file_ext = image.filename.split(".")[-1]
            filename = f"{uuid.uuid4()}.{file_ext}"
            file_path = os.path.join(UPLOAD_DIR, filename)
            
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(image.file, buffer)
            
            # In a real app, upload to S3. Here we just store the local path/mock URL
            # We'll assume a static file server will serve this, or just return the path for now.
            image_url = f"/uploads/{filename}"

        # 2. AI Classification (Gemini)
        # Pass the local file path for image analysis
        ai_result = analyze_complaint(
            name=name, 
            description=description, 
            location_text=location, 
            image_path=file_path if image else None
        )
        
        ai_sector = ai_result.get("department")
        ai_priority = ai_result.get("priority")
        refined_desc = ai_result.get("refined_description")
        confidence = ai_result.get("confidence")

        # 3. Determine Final Validation
        # If user provided a sector, use it, else use AI's
        if sector and sector in [s.value for s in Sector]:
            final_sector = sector
        else:
            final_sector = ai_sector
        
        # 4. Deduplication / Master Ticket Logic
        master_ticket_id = None
        is_master = False

        if latitude and longitude and final_sector:
            # Find active Master Tickets for this sector
            # We fetch all active ones for the sector and filter by distance in python 
            # (since no PostGIS and SQLModel filtering by complex math is hard in simple SQL)
            # For 50m radius, this is fine for city scale unless huge data.
            # Optimization: Filter roughly by bounding box if needed, but for now scan is ok.
            active_masters = session.exec(
                select(MasterTicket).where(
                    MasterTicket.department == final_sector,
                    MasterTicket.status.in_([ComplaintStatus.PENDING, ComplaintStatus.ASSIGNED, ComplaintStatus.IN_PROGRESS])
                )
            ).all()

            # from app.utils.geo import haversine_distance (Moved to top)

            for master in active_masters:
                if master.latitude and master.longitude:
                    dist = haversine_distance(latitude, longitude, master.latitude, master.longitude)
                    if dist <= 50: # 50 meters
                        master_ticket_id = master.id
                        is_master = False
                        # Update master updated_at
                        master.updated_at = datetime.utcnow()
                        session.add(master)
                        print(f"DEBUG: Merged into Master Ticket ID {master.id} (Distance: {dist}m)")
                        break
            
            if not master_ticket_id:
                # Create new Master Ticket
                new_master = MasterTicket(
                    department=final_sector,
                    priority=ai_priority,
                    status=ComplaintStatus.PENDING,
                    location=location,
                    latitude=latitude,
                    longitude=longitude
                )
                session.add(new_master)
                session.commit()
                session.refresh(new_master)
                master_ticket_id = new_master.id
                is_master = True
                print(f"DEBUG: Created new Master Ticket ID {new_master.id}")

        # 5. Create Complaint Object
        new_complaint = Complaint(
            name=name,
            description=refined_desc, # Use AI refined description
            location=location,
            latitude=latitude,
            longitude=longitude,
            sector=final_sector,
            priority=ai_priority, # AI decides priority
            status=ComplaintStatus.PENDING,
            issue_photo_url=image_url,
            ai_confidence_score=confidence,
            user_id=current_user.id,
            master_ticket_id=master_ticket_id,
            is_master=is_master
        )

        session.add(new_complaint)
        session.commit()
        session.refresh(new_complaint)
        return new_complaint
    except Exception as e:
        print(f"ERROR creating complaint: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/my", response_model=List[ComplaintRead])
async def read_my_complaints(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    statement = select(Complaint).where(Complaint.user_id == current_user.id).offset(skip).limit(limit).order_by(Complaint.created_at.desc())
    complaints = session.exec(statement).all()
    return complaints

@router.get("/", response_model=List[ComplaintRead])
async def read_all_complaints(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Only officers/admins should see all? For now, following existing logic
    if current_user.role == "CITIZEN":
        return await read_my_complaints(skip, limit, current_user, session)
        
    statement = select(Complaint).offset(skip).limit(limit).order_by(Complaint.created_at.desc())
    complaints = session.exec(statement).all()
    return complaints

@router.get("/{complaint_id}", response_model=ComplaintRead)
async def read_complaint(
    complaint_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    complaint = session.get(Complaint, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    # Access control
    if current_user.role == "CITIZEN" and complaint.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this complaint")
        
    return complaint

@router.patch("/{complaint_id}/status", response_model=ComplaintRead)
async def update_complaint_status(
    complaint_id: int,
    status: ComplaintStatus,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Only Officers or Admins
    if current_user.role not in [Role.OFFICER, Role.ADMIN]:
         raise HTTPException(status_code=403, detail="Not authorized to update status")
         
    complaint = session.get(Complaint, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    complaint.status = status
    session.refresh(complaint)
    return complaint

@router.post("/elaborate", response_model=dict)
async def elaborate_complaint_desc(
    description: Optional[str] = Form(None),
    location: Optional[str] = Form(None),
    image: Optional[UploadFile] = File(None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    from app.services.gemini_analyzer import elaborate_description
    
    print(f"DEBUG: Elaborate Request - Description: {description}, Location: {location}, Image: {image}")
    
    # Write to debug log file
    with open("debug_log.txt", "a") as f:
        f.write(f"DEBUG: Elaborate Request - Description: {description}, Location: {location}, Image: {image}, ImageFilename: {image.filename if image else 'None'}\n")
    
    # Handle image if present
    file_path = None
    if image:
        # Save temp
        file_ext = image.filename.split(".")[-1]
        filename = f"temp_{uuid.uuid4()}.{file_ext}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
            
    try:
        elaborated_text = elaborate_description(description, file_path, location)
        return {"refined_description": elaborated_text}
    finally:
        # Cleanup temp file
        if file_path and os.path.exists(file_path):
            try:
                os.remove(file_path)
            except:
                pass
