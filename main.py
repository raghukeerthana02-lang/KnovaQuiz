from fastapi import FastAPI
from pydantic import BaseModel
import random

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
    },
    {
        "id": 2,
        "question": "what is 4+5?",
        "options": [2, 3, 4, 9],
        "answer": 9,
        "topic": "math_basics",
    },
    {
        "id": 3,
        "question": "what is 9+10?",
        "options": [2, 3, 19, 5],
        "answer": 19,
        "topic": "math_basics",
    },
    {
        "id": 4,
        "question": "what is 5+10?",
        "options": [2, 3, 4, 15],
        "answer": 15,
        "topic": "math_basics",
    },
    {
        "id": 5,
        "question": "what is 2+1?",
        "options": [2, 3, 4, 5],
        "answer": 3,
        "topic": "math_basics",
    },
    {
        "id": 6,
        "question": "what is 2+9?",
        "options": [2, 3, 4, 5, 11],
        "answer": 11,
        "topic": "math_basics",
    },


]
flashcard_bank={ # we later replace with
    "math_basics":[
        "Addition means combining numbers"
        "Example: 2+3=5"
    ]
}
    

topic_stats={}
overconfidence_topics=set()
@app.get("/")
def home():
    return {"message": "Welcome to quizknova"}

@app.get("/question")
def question():
    return random.choice(question_bank)

@app.post("/submit")
def submit_ans(answer: Answer): #it must be in the answer class format like id, selectedans, confidence
    question = next((q for q in question_bank if q["id"] == answer.id), None)
    if not question:
        return {"error": "not found"}

    correct = question["answer"] == answer.selected_ans
    overconfidence = answer.confidence >= 4 and not correct
    topic=question["topic"] #topic:math_basic
    topic_stats.setdefault(topic, {"correct": 0, "total": 0}) #topic{correct:0, total:0}
    if correct:
        topic_stats[topic]["correct"]+=1
    topic_stats[topic]["total"]+=1
    accuracy=(topic_stats[topic]["correct"]/topic_stats[topic]["total"])*100
    if overconfidence:
        overconfidence_topics.add(topic)
    

    return {
        "correct": correct,
        "confidence": answer.confidence,
        "overconfidence detected": overconfidence,
        "topic performance":{
            topic:{
                "correct":topic_stats[topic]["correct"],
                "total": topic_stats[topic]["total"],
                "accuracy":accuracy,
            }
        }
    }
@app.get("/weak_topics")
def weak_topics():

    weak = []

    for topic in topic_stats:

        correct = topic_stats[topic]["correct"]
        total = topic_stats[topic]["total"]

        accuracy = correct / total

        if accuracy < 0.6:
            weak.append(topic)

    return {"weak_topics": weak}
@app.get("/flashcards")
def generate_flashcards():
    weak=[]
    for topic in topic_stats:
        correct=topic_stats[topic]["correct"]
        total = topic_stats[topic]["total"]

        accuracy = correct / total

        if accuracy < 0.6:
            weak.append(topic)
    result={}
    for topic in weak:
        if (topic in weak or topic in overconfidence_topics) and topic in flashcard_bank:
            result[topic]=flashcard_bank[topic]
    return result
