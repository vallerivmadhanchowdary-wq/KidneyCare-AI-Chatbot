from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from rag_chatbot import ask_chatbot

app = FastAPI(title="CKD Medical Chatbot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_methods=["*"],
    allow_headers=["*"]
)

class Question(BaseModel):
    question: str

@app.get("/")
def home():
    return {"message": "CKD Medical Chatbot API"}

@app.post("/query")
def query(data: Question):

    answer = ask_chatbot(data.question)

    return {
        "question": data.question,
        "answer": answer
    }