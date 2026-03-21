from fastapi import FastAPI
from pydantic import BaseModel

class Answer(BaseModel):
    id: int
    selected_ans: int
    confidence: int

app = FastAPI()

question_bank = [
    {
        "id": 1,
        "question": "what is 2+2?",
        "options": [2, 3, 4, 5],
        "answer": 4,
        "topic": "math_basics",
    }
]

@app.get("/")
def home():
    return {"message": "Welcome to quizknova"}

@app.get("/question")
def question():
    return question_bank[0]

@app.post("/submit")
def submit_ans(answer: Answer):
    question = next((q for q in question_bank if q["id"] == answer.id), None)
    if not question:
        return {"error": "not found"}

    correct = question["answer"] == answer.selected_ans
    overconfidence = answer.confidence >= 4 and not correct

    return {
        "correct": correct,
        "confidence": answer.confidence,
        "overconfidence detected": overconfidence,
    }
#mdsfksdlfksldfklsdfklds