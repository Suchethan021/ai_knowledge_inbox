from app.utils.embedding import embed_text

vec = embed_text("This is to test this part of the function again")

print(len(vec))
print(vec[:5])