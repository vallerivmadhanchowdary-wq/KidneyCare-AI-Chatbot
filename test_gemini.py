from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

response = client.models.generate_content(
    model=os.getenv("GEMINI_MODEL"),
    contents="Reply with API connection successful"
)

print(response.text)