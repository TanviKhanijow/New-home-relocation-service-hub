from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.expense import Expense
from app.auth.jwt import get_current_user
from app.schemas.budget import ExpenseCreate, ExpenseUpdate, ExpenseResponse, BudgetSummary

router = APIRouter(prefix="/api/budget", tags=["Budget"])


@router.get("", response_model=list[ExpenseResponse])
def list_expenses(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    expenses = db.query(Expense).filter(Expense.user_id == current_user.id).order_by(Expense.created_at).all()
    return [ExpenseResponse.model_validate(e) for e in expenses]


@router.post("", response_model=ExpenseResponse, status_code=201)
def create_expense(payload: ExpenseCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    expense = Expense(
        user_id=current_user.id,
        expense_type=payload.expense_type,
        amount=payload.amount,
        description=payload.description,
    )
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return ExpenseResponse.model_validate(expense)


@router.put("/{expense_id}", response_model=ExpenseResponse)
def update_expense(expense_id: int, payload: ExpenseUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    expense = db.query(Expense).filter(Expense.id == expense_id, Expense.user_id == current_user.id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    if payload.expense_type is not None:
        expense.expense_type = payload.expense_type
    if payload.amount is not None:
        expense.amount = payload.amount
    if payload.description is not None:
        expense.description = payload.description
    db.commit()
    db.refresh(expense)
    return ExpenseResponse.model_validate(expense)


@router.delete("/{expense_id}", status_code=204)
def delete_expense(expense_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    expense = db.query(Expense).filter(Expense.id == expense_id, Expense.user_id == current_user.id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    db.delete(expense)
    db.commit()


@router.get("/summary", response_model=BudgetSummary)
def get_summary(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    expenses = db.query(Expense).filter(Expense.user_id == current_user.id).all()
    total = sum(e.amount for e in expenses)
    moving = sum(e.amount for e in expenses if "moving" in e.expense_type.lower())
    utility = sum(e.amount for e in expenses if "utility" in e.expense_type.lower())
    furniture = sum(e.amount for e in expenses if "furniture" in e.expense_type.lower())
    return BudgetSummary(total_expenses=total, moving_cost=moving, utility_cost=utility, furniture_cost=furniture)
