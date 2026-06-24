from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, func
from app.database import Base


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    expense_type = Column(String(100), nullable=False)
    amount = Column(Float, nullable=False)
    description = Column(String(300), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
