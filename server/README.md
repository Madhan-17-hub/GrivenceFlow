# GrivenceFlow - Backend Server

A robust, AI-powered secure API built with **FastAPI** and **PostgreSQL**.

## Features

- **AI Integration**: Uses Google's Gemini API to automatically determine complaint category/sector and priority level based on user descriptions and uploaded photos.
- **JWT Authentication**: Secure login system with Access Tokens, protecting routes based on User roles.
- **Role-Based Access Control (RBAC)**: Supports roles like `Citizen`, `Master Admin`, `Roads Admin`, `Water Admin`, etc.
- **SQLite / PostgreSQL Database**: Easy to set up locally with SQLite and scale via PostgreSQL.
- **Photo Uploads**: Handles multi-part form data to securely save issue photos.

## Setup Instructions

1. **Create and Activate a Virtual Environment**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

2. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the `server` directory based on the `.env.example` file.
   You must provide a valid `SECRET_KEY` and a `GEMINI_API_KEY` for the AI analysis to work.
   ```env
   SECRET_KEY=your_secure_secret_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Initialize the Database**
   Run the following scripts to create the SQLite database file and the required tables:
   ```bash
   python create_db.py
   python create_tables.py
   ```

5. **(Optional) Bootstrap Admin Users**
   If you want to immediately log in as an admin or department worker, use the provided setup scripts:
   ```bash
   python create_admin_user.py  # Interactive prompt to create an admin
   # or
   python create_admins_bulk.py # Automatically provisions standard department admins
   ```

6. **Start the Server**
   Use the provided batch script or run Uvicorn directly:
   ```bash
   # Option 1 (Windows):
   .\start_server.bat
   
   # Option 2:
   python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```
   The API will be available at `http://localhost:8000`.

## API Documentation

FastAPI provides automatic interactive documentation. While the server is running, visit:
- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
