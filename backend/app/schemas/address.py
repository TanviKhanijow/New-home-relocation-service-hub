from pydantic import BaseModel, field_validator
from typing import Optional


class AddressUpdateCreate(BaseModel):
    category: str
    note: Optional[str] = None

    @field_validator("category")
    @classmethod
    def valid_category(cls, v: str) -> str:
        allowed = ["Bank", "Aadhaar", "PAN", "Insurance", "Subscription"]
        if v not in allowed:
            raise ValueError(f"Category must be one of {allowed}")
        return v


class AddressUpdateResponse(BaseModel):
    id: int
    user_id: int
    category: str
    note: Optional[str] = None
    completed: bool

    class Config:
        from_attributes = True
