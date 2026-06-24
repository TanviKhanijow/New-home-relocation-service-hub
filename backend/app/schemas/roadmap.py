from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class RoadmapTaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    due_date: Optional[str] = None


class RoadmapTaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    due_date: Optional[str] = None


class RoadmapTaskResponse(BaseModel):
    id: int
    user_id: int
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    due_date: Optional[str] = None
    completed: bool
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
