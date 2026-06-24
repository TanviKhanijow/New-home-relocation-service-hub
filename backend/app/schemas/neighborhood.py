from pydantic import BaseModel
from typing import Optional


class NeighborhoodAnalyzeRequest(BaseModel):
    budget: float
    family_size: int = 1
    work_distance: float = 10.0
    safety_preference: str = "medium"


class NeighborhoodResponse(BaseModel):
    id: int
    name: str
    city: Optional[str] = None
    safety_rating: float
    average_rent: float
    commute_time: int
    compatibility_score: float
    description: Optional[str] = None

    class Config:
        from_attributes = True
