from fastapi import APIRouter
from app.models.item import ItemResponse
from app.services.ingestion import get_all_items
from typing import List

router = APIRouter(prefix="/items", tags=["Items"])

@router.get("/", response_model=List[ItemResponse])
def list_items():
    return get_all_items()