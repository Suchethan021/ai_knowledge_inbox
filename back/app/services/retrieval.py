import json
from typing import List, Dict
from app.core.database import get_connection
from app.utils.embedding import embed_text
from app.utils.similarity import cosine_similarity


def retrieve_top_chunks(query: str, top_k: int = 3) -> List[Dict]:
    query_embedding = embed_text(query)

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT chunk_text, embedding FROM chunks
        """
    )

    rows = cursor.fetchall()
    results = []

    if not rows:
        conn.close()
        return []

    for row in rows:
        chunk_text = row["chunk_text"]

        if len(chunk_text.strip()) < 50:
            continue

        if not row["embedding"]:
            continue

        chunk_embedding = json.loads(row["embedding"])
        score = cosine_similarity(query_embedding, chunk_embedding)

        # Ignore unrelated chunks
        if score <= 0:
            continue

        results.append({
            "text": chunk_text,
            "score": score
        })

    conn.close()

    results.sort(key=lambda x: x["score"], reverse=True)
    return results[:top_k]
