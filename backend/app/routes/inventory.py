from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.inventory import InventoryItem
from app.auth.jwt import get_current_user
from app.schemas.inventory import InventoryItemCreate, InventoryItemUpdate, InventoryItemResponse, InventoryStats

router = APIRouter(prefix="/api/inventory", tags=["Inventory"])


@router.get("", response_model=list[InventoryItemResponse])
def list_inventory(
    search: str = Query("", max_length=100),
    category: str = Query(""),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(InventoryItem).filter(InventoryItem.user_id == current_user.id)
    if search:
        query = query.filter(InventoryItem.item_name.ilike(f"%{search}%"))
    if category:
        query = query.filter(InventoryItem.category == category)
    items = query.order_by(InventoryItem.created_at).all()
    return [InventoryItemResponse.model_validate(i) for i in items]


@router.post("", response_model=InventoryItemResponse, status_code=201)
def create_item(payload: InventoryItemCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = InventoryItem(
        user_id=current_user.id,
        item_name=payload.item_name,
        category=payload.category,
        quantity=payload.quantity or 1,
        estimated_value=payload.estimated_value or 0.0,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return InventoryItemResponse.model_validate(item)


@router.put("/{item_id}", response_model=InventoryItemResponse)
def update_item(item_id: int, payload: InventoryItemUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.query(InventoryItem).filter(InventoryItem.id == item_id, InventoryItem.user_id == current_user.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    if payload.item_name is not None:
        item.item_name = payload.item_name
    if payload.category is not None:
        item.category = payload.category
    if payload.quantity is not None:
        item.quantity = payload.quantity
    if payload.estimated_value is not None:
        item.estimated_value = payload.estimated_value
    db.commit()
    db.refresh(item)
    return InventoryItemResponse.model_validate(item)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.query(InventoryItem).filter(InventoryItem.id == item_id, InventoryItem.user_id == current_user.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(item)
    db.commit()


@router.get("/stats", response_model=InventoryStats)
def get_stats(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    items = db.query(InventoryItem).filter(InventoryItem.user_id == current_user.id).all()
    total_value = sum(i.estimated_value * i.quantity for i in items)
    categories = list(set(i.category for i in items if i.category))
    return InventoryStats(total_items=len(items), total_value=total_value, categories=categories)
