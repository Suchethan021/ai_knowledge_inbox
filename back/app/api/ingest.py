from fastapi import APIRouter
from app.models.item import ItemCreate, ItemResponse
from app.services.ingestion import create_item

router = APIRouter(prefix="/ingest", tags=["Ingest"])

@router.post("/", response_model=ItemResponse)
def ingest_item(item: ItemCreate):
    created = create_item(
        item_type=item.type,
        content=item.content,
        source_url=item.source_url,
    )

    return created