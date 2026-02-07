from fastapi import APIRouter
from app.models.query import QueryRequest, QueryResponse, SourceChunk
from app.services.retrieval import retrieve_top_chunks
from app.services.llm import generate_answer

router = APIRouter(prefix="/query", tags=["query"])

@router.post("/", response_model=QueryResponse)
def query_knowledge(req: QueryRequest):
    retrieved = retrieve_top_chunks(req.question, req.top_k)

    if not retrieved:
        return QueryResponse(
            answer="No relevant information found.",
            sources=[]
        )

    context = "\n\n".join(
        f"- {chunk['text']}" for chunk in retrieved
    )

    answer = generate_answer(req.question, context)

    sources = [
        SourceChunk(text=chunk["text"], score=chunk["score"])
        for chunk in retrieved
    ]

    return QueryResponse(
        answer=answer,
        sources=sources
    )
