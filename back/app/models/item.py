from pydantic import BaseModel
from typing import Optional

class ItemCreate(BaseModel):
    type: str
    content: str
    source_url: Optional[str] = None

class ItemResponse(BaseModel):
    id: int
    type: str
    content: str
    source_url: Optional[str]
    created_at: str