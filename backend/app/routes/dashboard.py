from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.roadmap import RoadmapTask
from app.models.expense import Expense
from app.auth.jwt import get_current_user
from app.schemas.dashboard import DashboardOverview

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/overview", response_model=DashboardOverview)
def get_overview(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    tasks = db.query(RoadmapTask).filter(RoadmapTask.user_id == current_user.id).all()
    total_tasks = len(tasks)
    completed_tasks = sum(1 for t in tasks if t.completed)
    progress_pct = (completed_tasks / total_tasks * 100) if total_tasks > 0 else 0.0

    expenses = db.query(Expense).filter(Expense.user_id == current_user.id).all()
    total_budget = sum(e.amount for e in expenses)

    return DashboardOverview(
        total_tasks=total_tasks,
        completed_tasks=completed_tasks,
        progress_percentage=round(progress_pct, 1),
        estimated_budget=total_budget,
        neighborhood_score=85.0,
    )
