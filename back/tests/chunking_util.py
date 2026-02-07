from app.utils.chunking import chunk_text

text = "just putting some text here to see how thr result is going to be.. " * 20
chunks = chunk_text(text, chunk_size=100, overlap=20)

for i, c in enumerate(chunks):
    print(f"Chunk {i}: {len(c)} chars")