from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class Neighborhood(Base):
    __tablename__ = "neighborhoods"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    city = Column(String(100), default="Bangalore")
    safety_rating = Column(Float, default=0.0)
    average_rent = Column(Float, default=0.0)
    commute_time = Column(Integer, default=0)
    compatibility_score = Column(Float, default=0.0)
    description = Column(String(500), nullable=True)
