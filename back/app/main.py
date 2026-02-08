from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.core.database import init_db
from app.api.ingest import router as ingest_router
from app.api.query import router as query_knowledge
from app.api.items import router as get_items
from fastapi.middleware.cors import CORSMiddleware

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app=FastAPI(
    title="AI Knowledge Inbox",
    lifespan=lifespan
)

@app.get("/health")
def health_check():
    return {"status": "ok"}

app.include_router(get_items)
app.include_router(ingest_router)
app.include_router(query_knowledge)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

