from sqlmodel import Session, select, create_engine
from app.config import settings
from app.models import User, Role, Sector
from app.auth import get_password_hash
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

engine = create_engine(settings.DATABASE_URL)

def create_worker():
    logger.info("Creating Test Worker...")
    
    with Session(engine) as session:
        email = "roads_worker@grivenceflow.com"
        
        existing = session.exec(select(User).where(User.email == email)).first()
        if existing:
            logger.info("Worker already exists.")
            return

        worker = User(
            full_name="Ramesh Worker",
            email=email,
            mobile="9876543210",
            password_hash=get_password_hash("worker123"),
            role=Role.WORKER.value,
            department=Sector.ROADS.value,
            is_available=True,
            is_verified=True
        )
        session.add(worker)
        session.commit()
        logger.info(f"Worker created: {email} / worker123")

if __name__ == "__main__":
    create_worker()
