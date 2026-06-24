import os
import uuid
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from fastapi.responses import JSONResponse

from app.config import settings
from app.models.user import User
from app.auth.jwt import get_current_user

router = APIRouter(prefix="/api/upload", tags=["File Upload"])

ALLOWED_TYPES = {".pdf", ".jpg", ".jpeg", ".png"}
MAX_SIZE = 10 * 1024 * 1024


@router.post("")
async def upload_file(file: UploadFile = File(...), current_user: User = Depends(get_current_user)):
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in ALLOWED_TYPES:
        raise HTTPException(status_code=400, detail=f"File type {ext} not allowed. Allowed: {ALLOWED_TYPES}")

    content = await file.read()
    if len(content) > MAX_SIZE:
        raise HTTPException(status_code=400, detail="File too large. Max 10MB")

    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    unique_name = f"{uuid.uuid4()}{ext}"
    file_path = os.path.join(settings.UPLOAD_DIR, unique_name)

    with open(file_path, "wb") as f:
        f.write(content)

    return JSONResponse(content={"filename": unique_name, "url": f"/uploads/{unique_name}", "size": len(content)})
