"""
Portfolio Backend – FastAPI
Provides the /api/contact endpoint for the contact form.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from datetime import datetime
import smtplib, os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

app = FastAPI(title="Prajwal Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory log (swap for Supabase/PostgreSQL in production)
contact_log: list[dict] = []


class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


@app.get("/")
def root():
    return {"status": "ok", "service": "Prajwal Portfolio API"}


@app.get("/health")
def health():
    return {"status": "healthy", "ts": datetime.utcnow().isoformat()}


@app.post("/api/contact")
def contact(msg: ContactMessage):
    entry = {
        "id": len(contact_log) + 1,
        "name": msg.name,
        "email": msg.email,
        "subject": msg.subject,
        "message": msg.message,
        "received_at": datetime.utcnow().isoformat(),
    }
    contact_log.append(entry)

    # Optional SMTP notification
    smtp_host = os.getenv("SMTP_HOST")
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    notify = os.getenv("NOTIFY_EMAIL", "prajwalsbandiwaddar@gmail.com")

    if smtp_host and smtp_user and smtp_pass:
        try:
            mail = MIMEMultipart("alternative")
            mail["Subject"] = f"[Portfolio] {msg.subject}"
            mail["From"] = smtp_user
            mail["To"] = notify
            body = f"From: {msg.name} <{msg.email}>\nSubject: {msg.subject}\n\n{msg.message}"
            mail.attach(MIMEText(body, "plain"))
            with smtplib.SMTP_SSL(smtp_host, 465) as s:
                s.login(smtp_user, smtp_pass)
                s.sendmail(smtp_user, notify, mail.as_string())
        except Exception:
            pass  # Don't fail the request on email errors

    return {"success": True, "message": "Message received!"}


@app.get("/api/contact/messages")
def messages(secret: str = ""):
    if secret != os.getenv("ADMIN_SECRET", "changeme"):
        raise HTTPException(status_code=403, detail="Forbidden")
    return {"count": len(contact_log), "messages": contact_log}
