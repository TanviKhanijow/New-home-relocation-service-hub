from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ExpenseCreate(BaseModel):
    expense_type: str
    amount: float
    description: Optional[str] = None


class ExpenseUpdate(BaseModel):
    expense_type: Optional[str] = None
    amount: Optional[float] = None
    description: Optional[str] = None


class ExpenseResponse(BaseModel):
    id: int
    user_id: int
    expense_type: str
    amount: float
    description: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class BudgetSummary(BaseModel):
    total_expenses: float = 0.0
    moving_cost: float = 0.0
    utility_cost: float = 0.0
    furniture_cost: float = 0.0
