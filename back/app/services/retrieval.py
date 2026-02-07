import json
from typing import List, Dict
from app.core.database import get_connection
from app.utils.embedding import embed_text
from app.utils.similarity import cosine_similarity

def retrieve_top_chunks(query: str, top_k: int=3) -> List[Dict]:

    query_embedding = embed_text(query)

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT chunk_text, embedding from chunks
        """
    )

    results = []

    for row in cursor.fetchall():
        chunk_text = row["chunk_text"]
        embedding_json = row["embedding"]
        chunk_embedding = json.loads(embedding_json)

        score = cosine_similarity(query_embedding, chunk_embedding)

        results.append({
            "text": chunk_text,
            "score": score
        })

        conn.close()

        results.sort(key = lambda x: x["score"], reverse=True)
        return results[:top_k]
    