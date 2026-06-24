from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ServiceResponse(BaseModel):
    id: int
    service_name: str
    category: str
    description: Optional[str] = None
    price: float

    class Config:
        from_attributes = True


class BookingCreate(BaseModel):
    service_id: int
    booking_date: Optional[str] = None


class BookingResponse(BaseModel):
    id: int
    user_id: int
    service_id: int
    booking_date: Optional[str] = None
    status: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
