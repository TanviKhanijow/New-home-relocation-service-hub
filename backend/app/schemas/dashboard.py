from pydantic import BaseModel


class DashboardOverview(BaseModel):
    total_tasks: int = 0
    completed_tasks: int = 0
    progress_percentage: float = 0.0
    estimated_budget: float = 0.0
    neighborhood_score: float = 0.0
