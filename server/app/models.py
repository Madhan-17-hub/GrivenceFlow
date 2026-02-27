from datetime import datetime
from typing import Optional
from enum import Enum
from sqlmodel import Field, SQLModel
from pydantic import EmailStr
from sqlalchemy import Column, String

class Role(str, Enum):
    CITIZEN = "CITIZEN"
    OFFICER = "OFFICER"
    ADMIN = "ADMIN"
    WORKER = "WORKER"

class Sector(str, Enum):
    ROADS = "Roads"
    WATER = "Water"
    ELECTRICITY = "Electricity"
    SANITATION = "Sanitation"
    OTHERS = "Others"

class Priority(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    CRITICAL = "Critical"

class ComplaintStatus(str, Enum):
    PENDING = "Pending"
    ASSIGNED = "Assigned"
    IN_PROGRESS = "In Progress"
    RESOLVED = "Resolved"
    REJECTED = "Rejected"
    ASSIGNED_TO_WORKER = "Assigned to Worker"
    WORK_IN_PROGRESS = "Work in Progress"
    WORK_COMPLETED = "Work Completed"
    VERIFIED = "Verified"

class UserBase(SQLModel):
    full_name: str
    mobile: Optional[str] = Field(default=None, index=True) # Mobile is now optional and not unique
    email: EmailStr = Field(index=True, unique=True, sa_column_kwargs={"unique": True}) # Email is now required and unique
    role: Role = Field(default=Role.CITIZEN)
    language: str = Field(default="en")
    district: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    address: Optional[str] = None
    gps_location: Optional[str] = None
    is_verified: bool = Field(default=False)
    google_id: Optional[str] = Field(default=None, sa_column_kwargs={"unique": True})
    department: Optional[Sector] = Field(default=None, sa_column=Column(String)) # For Officers
    is_available: bool = Field(default=True) # For Workers

class User(UserBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    password_hash: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: Optional[datetime] = None

class UserCreate(UserBase):
    password: Optional[str] = None

class UserRead(UserBase):
    id: int
    created_at: datetime
    last_login: Optional[datetime]

class ComplaintBase(SQLModel):
    name: str  # Renamed from title to match requirement
    description: str
    sector: Sector = Field(default=Sector.OTHERS, sa_column=Column(String)) # Was department
    priority: Priority = Field(default=Priority.MEDIUM, sa_column=Column(String))
    status: ComplaintStatus = Field(default=ComplaintStatus.PENDING, sa_column=Column(String))
    location: Optional[str] = None # Address
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    issue_photo_url: Optional[str] = None # Was image_url
    ai_confidence_score: Optional[float] = None # New field
    
class MasterTicket(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    department: Sector = Field(sa_column=Column(String))
    priority: Priority = Field(default=Priority.MEDIUM, sa_column=Column(String))
    status: ComplaintStatus = Field(default=ComplaintStatus.PENDING, sa_column=Column(String))
    location: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    assigned_worker_id: Optional[int] = Field(default=None, foreign_key="user.id")
    work_started_at: Optional[datetime] = None
    work_completed_at: Optional[datetime] = None
    completion_images: Optional[str] = None # JSON list of URLs

class MasterTicketRead(SQLModel):
    id: int
    department: Sector
    priority: Priority
    status: ComplaintStatus
    location: Optional[str]
    latitude: Optional[float]
    longitude: Optional[float]
    created_at: datetime
    updated_at: datetime
    complaint_count: int = 0
    assigned_worker_id: Optional[int] = None
    assigned_worker_name: Optional[str] = None

class Complaint(ComplaintBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    master_ticket_id: Optional[int] = Field(default=None, foreign_key="masterticket.id")
    is_master: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ComplaintCreate(ComplaintBase):
    pass

class ComplaintRead(ComplaintBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    master_ticket_id: Optional[int] = None
    is_master: bool = False

