import sys
import os

# Ensure we can import app modules
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlmodel import Session, select
from app.database import engine
from app.models import User, Role
from app.auth import get_password_hash

def create_admin_user():
    with Session(engine) as session:
        # Check if admin exists
        mobile = "9999999999"
        user = session.exec(select(User).where(User.mobile == mobile)).first()
        
        if user:
            print(f"User with mobile {mobile} already exists.")
            if user.role != Role.OFFICER:
                print("Updating role to OFFICER...")
                user.role = Role.OFFICER
                session.add(user)
                session.commit()
                print("Role updated.")
            return

        print("Creating Admin/Officer user...")
        # Create new user
        new_user = User(
            full_name="Officer Admin",
            mobile=mobile,
            password_hash=get_password_hash("admin123"),
            role=Role.OFFICER,
            is_verified=True,
            language="en"
        )
        
        session.add(new_user)
        session.commit()
        session.refresh(new_user)
        print(f"User created successfully! ID: {new_user.id}")
        print(f"Mobile: {mobile}")
        print("Password: admin123")

if __name__ == "__main__":
    create_admin_user()
