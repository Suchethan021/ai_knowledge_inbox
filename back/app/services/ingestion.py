from datetime import datetime, timezone
import json
from app.core.database import get_connection
from typing import Optional
from app.utils.chunking import chunk_text
from app.utils.embedding import embed_text
from app.utils.url_loader import fetch_text_from_url


def create_item(item_type: str, content: str | None, source_url: Optional[str] | None):
    if item_type == "note" and not content:
        raise ValueError("Note content is required")
    if item_type == "url" and not source_url:
        raise ValueError("source_url is required")
    
    created_at = datetime.now(timezone.utc).isoformat()

    conn = get_connection()
    cursor = conn.cursor()

    # insert item
    cursor.execute(
        """
        INSERT INTO items (type, content, source_url, created_at)
        VALUES (?,?,?,?)
        """,
        (item_type, content, source_url, created_at),
    )

    item_id = cursor.lastrowid

    conn.commit()
    conn.close()

    if item_type == "url":      
        extracted_text = fetch_text_from_url(source_url)
        chunks = chunk_text(extracted_text)
    else:
        chunks = chunk_text(content)

    conn = get_connection()
    cursor = conn.cursor()

    # insert chunks
    for index, chunk in enumerate(chunks):
        embedding_vector = embed_text(chunk)
        embedding_json = json.dumps(embedding_vector)

        cursor.execute(        
            """
            INSERT INTO chunks (item_id, chunk_text, embedding, chunk_index, created_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                item_id,
                chunk,
                embedding_json,
                index,
                created_at
            ),
        )

    conn.commit()
    conn.close()

    return {
        "id": item_id,
        "type": item_type,
        "content": content,
        "source_url": source_url,
        "created_at": created_at,
    }

def get_all_items():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT id, type, content, source_url, created_at
        FROM items
        ORDER BY created_at DESC
        """
    )

    rows = cursor.fetchall()
    conn.close()

    return [dict(row) for row in rows]

