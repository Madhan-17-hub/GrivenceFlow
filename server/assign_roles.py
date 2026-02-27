from sqlmodel import Session, select
from app.database import engine
from app.models import User, Role, Sector
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password):
    return pwd_context.hash(password)

def create_or_update_user(session, mobile, password, role, department=None, name="User"):
    statement = select(User).where(User.mobile == mobile)
    user = session.exec(statement).first()
    
    if not user:
        print(f"Creating user {mobile} ({role})")
        user = User(
            mobile=mobile,
            full_name=name,
            password_hash=get_password_hash(password),
            role=role,
            department=department,
            is_verified=True
        )
        session.add(user)
    else:
        print(f"Updating user {mobile} ({role})")
        user.role = role
        user.department = department
        # user.password_hash = get_password_hash(password) # Optional: Reset password
        session.add(user)
    
    session.commit()
    session.refresh(user)
    return user

def main():
    with Session(engine) as session:
        # Create Main Admin
        create_or_update_user(session, "9999999999", "admin123", Role.ADMIN, name="Master Admin")
        
        # Create Roads Officer
        create_or_update_user(session, "8888888881", "roads123", Role.OFFICER, Sector.ROADS, name="Roads Officer")
        print("Roads Officer: 8888888881 / roads123")
        
        # Create Water Officer
        create_or_update_user(session, "8888888882", "water123", Role.OFFICER, Sector.WATER, name="Water Officer")
        print("Water Officer: 8888888882 / water123")

        # Create Sanitation Officer
        create_or_update_user(session, "8888888883", "sanitation123", Role.OFFICER, Sector.SANITATION, name="Sanitation Officer")
        print("Sanitation Officer: 8888888883 / sanitation123")

        # Create Electricity Officer
        create_or_update_user(session, "8888888884", "electricity123", Role.OFFICER, Sector.ELECTRICITY, name="Electricity Officer")
        print("Electricity Officer: 8888888884 / electricity123")

        # Create Admin
        create_or_update_user(session, "9999999999", "admin123", Role.ADMIN, name="Master Admin")
        print("Master Admin: 9999999999 / admin123")

if __name__ == "__main__":
    main()
