@echo off
REM Navigate to the script's directory
cd /d "%~dp0"

REM Activate virtual environment if it exists (optional check)
if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
)

REM Setup Database
echo ensuring database...
python create_db.py
python create_tables.py

REM Start the server
echo Starting FastAPI Server...
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

pause
