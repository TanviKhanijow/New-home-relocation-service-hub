from sqlalchemy import Column, Integer, String, Float
from app.database import Base


class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    service_name = Column(String(200), nullable=False)
    category = Column(String(100), nullable=False)
    description = Column(String(500), nullable=True)
    price = Column(Float, default=0.0)
