import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.config import settings

def send_worker_welcome_email(email: str, full_name: str, password: str):
    """
    Sends a welcome email to the newly created worker with their credentials.
    Uses SMTP if settings are configured.
    Otherwise, prints the email content to stdout for development.
    """
    subject = "Welcome to GrievanceFlow - Your Worker Account"
    html_content = f"""
    <html>
        <body>
            <h1>Welcome, {full_name}!</h1>
            <p>You have been registered as a Field Worker in the GrievanceFlow system.</p>
            <p>Here are your login credentials:</p>
            <ul>
                <li><strong>Email:</strong> {email}</li>
                <li><strong>Password:</strong> {password}</li>
            </ul>
            <p>Please login and change your password immediately.</p>
        </body>
    </html>
    """
    
    # Check if SMTP settings are provided
    if settings.SMTP_HOST and settings.SMTP_USER and settings.SMTP_PASSWORD:
        try:
            msg = MIMEMultipart()
            msg['From'] = settings.SMTP_USER
            msg['To'] = email
            msg['Subject'] = subject
            msg.attach(MIMEText(html_content, 'html'))

            # Connect to SMTP Server
            server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT)
            server.starttls() # Secure the connection
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            
            # Send Email
            server.send_message(msg)
            server.quit()
            
            print(f"SMTP Email sent to {email}")
            return True
            
        except Exception as e:
            print(f"Failed to send email via SMTP: {e}")
            # Fallback to print
    else:
        print("SMTP settings not configured (SMTP_HOST, SMTP_USER, SMTP_PASSWORD).")

    # Fallback / Dev Mode
    print("="*60)
    print(f" [MOCK EMAIL] To: {email}")
    print(f" Subject: {subject}")
    print("-" * 60)
    print(f" Body:\nWelcome, {full_name}!\n\nCredentials:\nEmail: {email}\nPassword: {password}\n")
    print("="*60)
    return False
