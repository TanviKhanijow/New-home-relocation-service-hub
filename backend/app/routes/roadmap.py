from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.roadmap import RoadmapTask
from app.auth.jwt import get_current_user
from app.schemas.roadmap import RoadmapTaskCreate, RoadmapTaskUpdate, RoadmapTaskResponse

router = APIRouter(prefix="/api/roadmap", tags=["Relocation Roadmap"])


@router.get("/tasks", response_model=list[RoadmapTaskResponse])
def list_tasks(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    tasks = db.query(RoadmapTask).filter(RoadmapTask.user_id == current_user.id).order_by(RoadmapTask.created_at).all()
    return [RoadmapTaskResponse.model_validate(t) for t in tasks]


@router.post("/tasks", response_model=RoadmapTaskResponse, status_code=201)
def create_task(payload: RoadmapTaskCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    task = RoadmapTask(
        user_id=current_user.id,
        title=payload.title,
        description=payload.description,
        category=payload.category,
        due_date=payload.due_date,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return RoadmapTaskResponse.model_validate(task)


@router.put("/tasks/{task_id}", response_model=RoadmapTaskResponse)
def update_task(task_id: int, payload: RoadmapTaskUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    task = db.query(RoadmapTask).filter(RoadmapTask.id == task_id, RoadmapTask.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if payload.title is not None:
        task.title = payload.title
    if payload.description is not None:
        task.description = payload.description
    if payload.category is not None:
        task.category = payload.category
    if payload.due_date is not None:
        task.due_date = payload.due_date
    db.commit()
    db.refresh(task)
    return RoadmapTaskResponse.model_validate(task)


@router.patch("/tasks/{task_id}/complete", response_model=RoadmapTaskResponse)
def toggle_complete(task_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    task = db.query(RoadmapTask).filter(RoadmapTask.id == task_id, RoadmapTask.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    task.completed = not task.completed
    db.commit()
    db.refresh(task)
    return RoadmapTaskResponse.model_validate(task)


@router.delete("/tasks/{task_id}", status_code=204)
def delete_task(task_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    task = db.query(RoadmapTask).filter(RoadmapTask.id == task_id, RoadmapTask.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    db.delete(task)
    db.commit()
