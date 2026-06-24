from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from app.database import Base


class Setting(Base):
    __tablename__ = "settings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    language = Column(String(10), default="en")
    theme = Column(String(10), default="light")
    email_notifications = Column(Boolean, default=True)
