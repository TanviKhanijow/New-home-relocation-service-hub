from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.neighborhood import Neighborhood
from app.auth.jwt import get_current_user
from app.schemas.neighborhood import NeighborhoodAnalyzeRequest, NeighborhoodResponse

router = APIRouter(prefix="/api/neighborhood", tags=["Neighborhood"])


@router.post("/analyze", response_model=list[NeighborhoodResponse])
def analyze_neighborhood(
    payload: NeighborhoodAnalyzeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    neighborhoods = db.query(Neighborhood).all()
    scored = []
    for n in neighborhoods:
        score = n.compatibility_score
        if payload.safety_preference == "high":
            score += n.safety_rating * 2
        if n.average_rent <= payload.budget:
            score += 10
        else:
            score -= 10
        if n.commute_time <= payload.work_distance:
            score += 5
        scored.append((score, n))

    scored.sort(key=lambda x: x[0], reverse=True)
    return [NeighborhoodResponse.model_validate(n) for _, n in scored[:5]]


@router.get("", response_model=list[NeighborhoodResponse])
def list_neighborhoods(db: Session = Depends(get_db)):
    neighborhoods = db.query(Neighborhood).all()
    return [NeighborhoodResponse.model_validate(n) for n in neighborhoods]
