from typing import List
from sentence_transformers import SentenceTransformer

_model = SentenceTransformer("all-MiniLM-L6-v2")

def embed_text(text: str) -> List[float]:

    if not text:
        return []
    
    vector = _model.encode(text)
    return vector.tolist()