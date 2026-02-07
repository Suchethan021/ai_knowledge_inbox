from typing import List

def chunk_text(text: str, chunk_size: int=500, overlap: int=50) -> List[str]:

    if not text:
        return []
    
    if overlap >= chunk_size:
        raise ValueError("overlap must be greater than chunk size")
    
    text = text.strip()
    chunks: List[str] = []

    start = 0
    text_length = len(text)

    while start<text_length:
        end = start + chunk_size
        chunk = text[start:end]
        chunks.append(chunk)
        start = end -overlap

    return chunks