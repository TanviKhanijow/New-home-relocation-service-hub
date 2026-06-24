from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class PassportCreate(BaseModel):
    relocation_history: Optional[str] = "[]"
    utility_records: Optional[str] = "[]"
    saved_addresses: Optional[str] = "[]"
    documents: Optional[str] = "[]"


class PassportResponse(BaseModel):
    id: int
    user_id: int
    relocation_history: str
    utility_records: str
    saved_addresses: str
    documents: str
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
