from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlmodel import Session, select
from app.database import get_session
from app.models import User, UserCreate, UserRead, Role
from app.schemas import (
    UserCreateRequest, LoginRequest, TokenResponse, 
    OTPVerifyRequest, GoogleLoginRequest, RefreshTokenRequest
)
from app.auth import (
    get_password_hash, verify_password, create_access_token, 
    create_refresh_token, verify_google_token, generate_otp, 
    verify_otp_code, decode_token, settings
)
from app.deps import get_current_user

router = APIRouter()

@router.post("/register", response_model=UserRead)
def register(user_in: UserCreateRequest, background_tasks: BackgroundTasks, session: Session = Depends(get_session)):
    # Check if email exists
    existing_user = session.exec(select(User).where(User.email == user_in.email)).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Check if mobile exists (optional check, if provided)
    if user_in.mobile:
        existing_mobile = session.exec(select(User).where(User.mobile == user_in.mobile)).first()
        if existing_mobile:
             # We can allow duplicate mobiles now as per requirements, or warn. 
             # Requirement: "Phone number becomes optional metadata... non-unique"
             # So we do NOT block on mobile.
             pass

    # Hash password
    hashed_password = get_password_hash(user_in.password)
    
    # Create user object
    user = User(
        full_name=user_in.full_name,
        email=user_in.email, # Required
        mobile=user_in.mobile, # Optional
        password_hash=hashed_password,
        role=Role.CITIZEN,
        language=user_in.language,
        district=user_in.district,
        state=user_in.state,
        pincode=user_in.pincode,
        address=user_in.address,
        gps_location=user_in.gps_location,
        is_verified=False
    )
    
    session.add(user)
    session.commit()
    session.refresh(user)

    # Mock Send OTP (if mobile provided) - Optional now
    if user.mobile:
        otp = generate_otp(user.mobile)
        # background_tasks.add_task(send_sms, user.mobile, otp) 
    
    return user

@router.post("/login", response_model=TokenResponse)
def login(login_data: LoginRequest, session: Session = Depends(get_session)):
    # Check if user entered a mobile number (Legacy check)
    if login_data.email.isdigit() and len(login_data.email) >= 10:
         raise HTTPException(
             status_code=400, 
             detail="Mobile login is deprecated. Please use your email address."
         )

    user = session.exec(select(User).where(User.email == login_data.email)).first()
    if not user or not user.password_hash or not verify_password(login_data.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    refresh_token = create_refresh_token(data={"sub": str(user.id)})
    
    return TokenResponse(
        access_token=access_token, 
        refresh_token=refresh_token, 
        token_type="bearer",
        user=user
    )

@router.post("/verify-otp")
def verify_otp(otp_data: OTPVerifyRequest, session: Session = Depends(get_session)):
    if not verify_otp_code(otp_data.mobile, otp_data.otp):
         raise HTTPException(status_code=400, detail="Invalid OTP")
    
    user = session.exec(select(User).where(User.mobile == otp_data.mobile)).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.is_verified = True
    session.add(user)
    session.commit()
    
    return {"message": "OTP verified successfully"}

@router.post("/google", response_model=TokenResponse)
def google_login(google_data: GoogleLoginRequest, session: Session = Depends(get_session)):
    id_info = verify_google_token(google_data.id_token)
    if not id_info:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Google Token")
    
    email = id_info.get("email")
    google_id = id_info.get("sub")
    name = id_info.get("name")
    
    if not email:
        raise HTTPException(status_code=400, detail="Google token missing email")

    # Check if user exists by google_id or email
    user = session.exec(select(User).where((User.google_id == google_id) | (User.email == email))).first()
    
    if not user:
        # Auto-register
        user = User(
            full_name=name,
            mobile="", # Mobile might be missing from Google, require update later?
            email=email,
            google_id=google_id,
            role=Role.CITIZEN,
            is_verified=True # Trust Google?
        )
        session.add(user)
        session.commit()
        session.refresh(user)
    else:
        # Link Google ID if not linked
        if not user.google_id:
            user.google_id = google_id
            session.add(user)
            session.commit()
            session.refresh(user)
    
    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    refresh_token = create_refresh_token(data={"sub": str(user.id)})
    
    return TokenResponse(
        access_token=access_token, 
        refresh_token=refresh_token, 
        token_type="bearer",
        user=user
    )

@router.post("/refresh-token", response_model=TokenResponse)
def refresh_token(refresh_data: RefreshTokenRequest, session: Session = Depends(get_session)):
    payload = decode_token(refresh_data.refresh_token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")
    
    user_id = payload.get("sub")
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
        
    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    # Optional: Rotate refresh token
    new_refresh_token = create_refresh_token(data={"sub": str(user.id)})
    
    return TokenResponse(
        access_token=access_token, 
        refresh_token=new_refresh_token, 
        token_type="bearer",
        user=user
    )

@router.get("/me", response_model=UserRead)
def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.post("/logout")
def logout():
    return {"message": "Logout successful. Please remove token from client."}
