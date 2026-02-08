from pydantic import BaseModel
from typing import Optional, Literal

class ItemCreate(BaseModel):
    type: Literal["note","url"]
    content: Optional[str] = None
    source_url: Optional[str] = None

class ItemResponse(BaseModel):
    id: int
    type: str
    content: Optional[str]
    source_url: Optional[str]
    created_at: str