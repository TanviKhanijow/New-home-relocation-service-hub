from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.passport import Passport
from app.auth.jwt import get_current_user
from app.schemas.passport import PassportCreate, PassportResponse

router = APIRouter(prefix="/api/passport", tags=["Relocation Passport"])


@router.get("", response_model=PassportResponse)
def get_passport(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    passport = db.query(Passport).filter(Passport.user_id == current_user.id).first()
    if not passport:
        passport = Passport(user_id=current_user.id)
        db.add(passport)
        db.commit()
        db.refresh(passport)
    return PassportResponse.model_validate(passport)


@router.post("", response_model=PassportResponse, status_code=201)
def create_passport(payload: PassportCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    existing = db.query(Passport).filter(Passport.user_id == current_user.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Passport already exists")
    passport = Passport(
        user_id=current_user.id,
        relocation_history=payload.relocation_history or "[]",
        utility_records=payload.utility_records or "[]",
        saved_addresses=payload.saved_addresses or "[]",
        documents=payload.documents or "[]",
    )
    db.add(passport)
    db.commit()
    db.refresh(passport)
    return PassportResponse.model_validate(passport)


@router.put("", response_model=PassportResponse)
def update_passport(payload: PassportCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    passport = db.query(Passport).filter(Passport.user_id == current_user.id).first()
    if not passport:
        raise HTTPException(status_code=404, detail="Passport not found")
    if payload.relocation_history is not None:
        passport.relocation_history = payload.relocation_history
    if payload.utility_records is not None:
        passport.utility_records = payload.utility_records
    if payload.saved_addresses is not None:
        passport.saved_addresses = payload.saved_addresses
    if payload.documents is not None:
        passport.documents = payload.documents
    db.commit()
    db.refresh(passport)
    return PassportResponse.model_validate(passport)
