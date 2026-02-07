from fastapi import APIRouter
from app.models.item import ItemCreate, ItemResponse
from app.services.ingestion import create_item, get_all_items
from typing import List

router = APIRouter(prefix="/ingest", tags=["Ingest"])

@router.post("/", response_model=ItemResponse)
def ingest_item(item: ItemCreate):
    created = create_item(
        item_type=item.type,
        content=item.content,
        source_url=item.source_url,
    )

    return created

@router.get("/", response_model=List[ItemResponse])
def list_items():
    return get_all_items()