from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.setting import Setting
from app.auth.jwt import get_current_user
from app.schemas.setting import SettingUpdate, SettingResponse

router = APIRouter(prefix="/api/settings", tags=["Settings"])


@router.get("", response_model=SettingResponse)
def get_settings(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    setting = db.query(Setting).filter(Setting.user_id == current_user.id).first()
    if not setting:
        setting = Setting(user_id=current_user.id)
        db.add(setting)
        db.commit()
        db.refresh(setting)
    return SettingResponse.model_validate(setting)


@router.put("", response_model=SettingResponse)
def update_settings(payload: SettingUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    setting = db.query(Setting).filter(Setting.user_id == current_user.id).first()
    if not setting:
        setting = Setting(user_id=current_user.id)
        db.add(setting)
        db.commit()
        db.refresh(setting)
    if payload.language is not None:
        setting.language = payload.language
    if payload.theme is not None:
        setting.theme = payload.theme
    if payload.email_notifications is not None:
        setting.email_notifications = payload.email_notifications
    db.commit()
    db.refresh(setting)
    return SettingResponse.model_validate(setting)
