from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.database import create_db_and_tables
from app.routes import auth

@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield

app = FastAPI(lifespan=lifespan, title="Citizen Grievance Redressal Auth")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from fastapi.staticfiles import StaticFiles
import os

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
from app.routes import complaints, department_routes, admin_routes
app.include_router(complaints.router, prefix="/complaints", tags=["Complaints"])
app.include_router(department_routes.router, prefix="/department", tags=["Department"])
app.include_router(admin_routes.router, prefix="/admin", tags=["Admin"])
from app.routes import worker
app.include_router(worker.router, prefix="/worker", tags=["Worker"])

from app.routes import uploads
app.include_router(uploads.router, prefix="", tags=["Uploads"])

# Mount uploads directory
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


@app.get("/")
def read_root():
    return {"message": "Welcome to Citizen Grievance Redressal Platform Auth API"}
