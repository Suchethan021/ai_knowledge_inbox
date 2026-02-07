import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise RuntimeError("GEMINI_API_KEY not set")

client = genai.Client(api_key=api_key)

print("Available models:\n")

for model in client.models.list():
    print(f"- {model.name}")
    if hasattr(model, "supported_generation_methods"):
        print(f"  supports: {model.supported_generation_methods}")
