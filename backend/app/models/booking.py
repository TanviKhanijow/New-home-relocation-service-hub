from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, func
from app.database import Base


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    service_id = Column(Integer, ForeignKey("services.id"), nullable=False)
    booking_date = Column(String(20), nullable=True)
    status = Column(String(20), default="pending")
    created_at = Column(DateTime, server_default=func.now())
