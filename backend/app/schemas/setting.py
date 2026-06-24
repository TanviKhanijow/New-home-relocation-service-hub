from pydantic import BaseModel
from typing import Optional


class SettingUpdate(BaseModel):
    language: Optional[str] = None
    theme: Optional[str] = None
    email_notifications: Optional[bool] = None


class SettingResponse(BaseModel):
    id: int
    user_id: int
    language: str
    theme: str
    email_notifications: bool

    class Config:
        from_attributes = True
