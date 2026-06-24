from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.address import AddressUpdate
from app.auth.jwt import get_current_user
from app.schemas.address import AddressUpdateCreate, AddressUpdateResponse

router = APIRouter(prefix="/api/address", tags=["Address Updates"])


@router.get("", response_model=list[AddressUpdateResponse])
def list_addresses(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    items = db.query(AddressUpdate).filter(AddressUpdate.user_id == current_user.id).all()
    return [AddressUpdateResponse.model_validate(i) for i in items]


@router.post("", response_model=AddressUpdateResponse, status_code=201)
def create_address(payload: AddressUpdateCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = AddressUpdate(user_id=current_user.id, category=payload.category, note=payload.note)
    db.add(item)
    db.commit()
    db.refresh(item)
    return AddressUpdateResponse.model_validate(item)


@router.put("/{item_id}", response_model=AddressUpdateResponse)
def update_address(item_id: int, payload: AddressUpdateCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.query(AddressUpdate).filter(AddressUpdate.id == item_id, AddressUpdate.user_id == current_user.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    item.category = payload.category
    item.note = payload.note
    db.commit()
    db.refresh(item)
    return AddressUpdateResponse.model_validate(item)


@router.patch("/{item_id}/complete", response_model=AddressUpdateResponse)
def toggle_complete(item_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.query(AddressUpdate).filter(AddressUpdate.id == item_id, AddressUpdate.user_id == current_user.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    item.completed = not item.completed
    db.commit()
    db.refresh(item)
    return AddressUpdateResponse.model_validate(item)


@router.delete("/{item_id}", status_code=204)
def delete_address(item_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.query(AddressUpdate).filter(AddressUpdate.id == item_id, AddressUpdate.user_id == current_user.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(item)
    db.commit()
