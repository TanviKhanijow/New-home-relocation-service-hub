from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class InventoryItemCreate(BaseModel):
    item_name: str
    category: Optional[str] = None
    quantity: Optional[int] = 1
    estimated_value: Optional[float] = 0.0


class InventoryItemUpdate(BaseModel):
    item_name: Optional[str] = None
    category: Optional[str] = None
    quantity: Optional[int] = None
    estimated_value: Optional[float] = None


class InventoryItemResponse(BaseModel):
    id: int
    user_id: int
    item_name: str
    category: Optional[str] = None
    quantity: int
    estimated_value: float
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class InventoryStats(BaseModel):
    total_items: int = 0
    total_value: float = 0.0
    categories: list[str] = []
