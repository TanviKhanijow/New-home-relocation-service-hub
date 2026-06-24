from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class PostCreate(BaseModel):
    content: str


class CommentCreate(BaseModel):
    content: str


class CommentResponse(BaseModel):
    id: int
    post_id: int
    user_id: int
    content: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class PostResponse(BaseModel):
    id: int
    user_id: int
    content: str
    like_count: int = 0
    comment_count: int = 0
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
