from sqlmodel import Session, select, create_engine
from app.config import settings
from app.models import User, Role, Sector
from app.auth import get_password_hash
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

engine = create_engine(settings.DATABASE_URL)

ADMIN_USERS = [
    {
        "full_name": "Master Admin",
        "email": "admin@grivenceflow.com",
        "mobile": "9999999999",
        "password": "admin123",
        "role": Role.ADMIN,
        "department": None
    },
    {
        "full_name": "Roads Admin",
        "email": "roads_admin@grivenceflow.com",
        "mobile": "8888888881",
        "password": "roads123",
        "role": Role.OFFICER,
        "department": Sector.ROADS
    },
    {
        "full_name": "Water Admin",
        "email": "water_admin@grivenceflow.com",
        "mobile": "8888888882",
        "password": "water123",
        "role": Role.OFFICER,
        "department": Sector.WATER
    },
    {
        "full_name": "Sanitation Admin",
        "email": "sanitation_admin@grivenceflow.com",
        "mobile": "8888888883",
        "password": "sanitation123",
        "role": Role.OFFICER,
        "department": Sector.SANITATION
    },
    {
        "full_name": "Electricity Admin",
        "email": "electricity_admin@grivenceflow.com",
        "mobile": "8888888884",
        "password": "electricity123",
        "role": Role.OFFICER,
        "department": Sector.ELECTRICITY
    }
]

def create_admins():
    logger.info("Starting Bulk Admin Creation...")
    
    with Session(engine) as session:
        for admin_data in ADMIN_USERS:
            # Check if user exists by email
            existing_user = session.exec(select(User).where(User.email == admin_data["email"])).first()
            
            if existing_user:
                logger.info(f"User {admin_data['email']} already exists. Updating...")
                existing_user.full_name = admin_data["full_name"]
                existing_user.mobile = admin_data["mobile"]
                existing_user.role = admin_data["role"]
                existing_user.department = admin_data["department"]
                # Optional: Update password if needed, but usually we don't reset existing passwords unless asked
                # Here we will reset to match the det.txt for consistency
                existing_user.password_hash = get_password_hash(admin_data["password"])
                session.add(existing_user)
            else:
                logger.info(f"Creating new user {admin_data['email']}...")
                new_user = User(
                    full_name=admin_data["full_name"],
                    email=admin_data["email"],
                    mobile=admin_data["mobile"],
                    password_hash=get_password_hash(admin_data["password"]),
                    role=admin_data["role"],
                    department=admin_data["department"],
                    is_verified=True
                )
                session.add(new_user)
        
        session.commit()
        logger.info("All admins processed successfully.")

if __name__ == "__main__":
    create_admins()
