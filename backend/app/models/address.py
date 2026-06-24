from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from app.database import Base


class AddressUpdate(Base):
    __tablename__ = "address_updates"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    category = Column(String(50), nullable=False)
    note = Column(String(300), nullable=True)
    completed = Column(Boolean, default=False)
