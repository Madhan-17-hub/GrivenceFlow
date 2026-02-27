from typing import Optional
from pydantic import BaseModel, EmailStr
from app.models import Role, UserRead

class UserCreateRequest(BaseModel):
    full_name: str
    email: EmailStr
    mobile: Optional[str] = None
    password: str
    language: str = "en"
    district: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    address: Optional[str] = None
    gps_location: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
    user: UserRead

class OTPVerifyRequest(BaseModel):
    mobile: str
    otp: str

class GoogleLoginRequest(BaseModel):
    id_token: str

class RefreshTokenRequest(BaseModel):
    refresh_token: str

class WorkerAssignRequest(BaseModel):
    worker_id: int

class WorkerCreate(BaseModel):
    email: EmailStr
    full_name: str
    password: str
    mobile_number: Optional[str] = None

class WorkerUpdateStatusRequest(BaseModel):
    status: str # WORK_STARTED, WORK_COMPLETED
    completion_images: Optional[list[str]] = None
