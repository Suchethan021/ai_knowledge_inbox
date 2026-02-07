import os
from google import genai
from dotenv import load_dotenv
load_dotenv()

USE_GEMINI = os.getenv("USE_GEMINI", "false").lower() == "true"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")


def generate_answer(question: str, context: str) -> str:
    if not USE_GEMINI or not GEMINI_API_KEY:
        return (
            "Based on the retrieved context, here is a relevant answer:\n\n"
            + context[:500]
        )
    print("USE_GEMINI:", USE_GEMINI)
    print("GEMINI_API_KEY present:", bool(GEMINI_API_KEY))

    client = genai.Client(api_key=GEMINI_API_KEY)

    prompt = f"""
Answer the question using only the information below.
If the answer is not present, say you don't know.

Context:
{context}

Question:
{question}
"""

    response = client.models.generate_content(
        model="models/gemini-flash-latest",
        contents=prompt,
    )

    return response.text
