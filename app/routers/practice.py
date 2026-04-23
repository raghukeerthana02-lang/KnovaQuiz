from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
import random

from app.database import get_db
from app.models import Progress, AttemptHistory, Overconfidence, User
from app.schemas import Answer
from app.security import get_current_user

from app.curriculum_graph import (
    question_bank,
    microtopic_lessons
)
router=APIRouter()

@router.get("/question")
def question(difficulty:str=Query(None)):#query param after the ?..so it means accept difficulty from url if user sends or keep it empty
    if difficulty:
        filtered_qns=[q for q in question_bank if "difficulty" in q and q["difficulty"]==difficulty]
        if not filtered_qns:
            return {"Sorry, this difficulty doesn't exist"}
        return random.choice(filtered_qns)
    return random.choice(question_bank)
def get_stage_accuracy(db, user_id, microtopic, difficulty):
    record=db.query(Progress).filter(
        Progress.user_id==user_id,
        Progress.microtopic==microtopic,
        Progress.difficulty==difficulty
    ).first()

    if not record or record.attempts==0:
        return 0
    return record.correct/record.attempts
@router.post("/submit")
def submit_ans(
    answer: Answer,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    question = next(
        (q for q in question_bank if q["id"] == answer.id),
        None
    )

    if not question:
        return {"error": "Question not found"}

    correct = question["answer"] == answer.selected_ans
    overconfidence = answer.confidence >= 4 and not correct

    topic = question["topic"]
    microtopic = question["microtopic"]
    difficulty = question["difficulty"]

    # ---------- Update Progress table ----------

    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.microtopic == microtopic,
        Progress.difficulty == difficulty
    ).first()

    if not progress:
        progress = Progress(
            user_id=current_user.id,
            microtopic=microtopic,
            difficulty=difficulty,
            attempts=0,
            correct=0
        )
        db.add(progress)

    progress.attempts += 1

    if correct:
        progress.correct += 1

    db.commit()

 

    history = AttemptHistory(
        user_id=current_user.id,
        microtopic=microtopic,
        difficulty=difficulty,
        correct=int(correct),
        confidence=answer.confidence
    )

    db.add(history)
    db.commit()

    if overconfidence:

        oc = Overconfidence(
            user_id=current_user.id,
            microtopic=microtopic
        )

        db.add(oc)
        db.commit()


    records = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.microtopic == microtopic
    ).all()

    performance = {}

    for level in ["easy", "medium", "hard"]:

        record = next(
            (r for r in records if r.difficulty == level),
            None
        )

        if record:
            correct_val = record.correct
            total_val = record.attempts

            accuracy_val = (
                (correct_val / total_val) * 100
                if total_val > 0 else 0
            )

        else:
            correct_val = 0
            total_val = 0
            accuracy_val = 0

        performance[level] = {
            "correct": correct_val,
            "total": total_val,
            "accuracy": accuracy_val
        }

    return {
        "is_correct": correct,
        "confidence": answer.confidence,
        "overconfidence_detected": overconfidence,
        "topic_performance": {
            topic: performance
        }
    }
@router.get("/practice/{microtopic}")
def practice(microtopic:str, difficulty:str=Query(None)):
    filtered_qns=[q for q in question_bank if q["microtopic"]==microtopic and 
    (difficulty is None or q["difficulty"]==difficulty)]
    if not filtered_qns:
        return{"No practice questions available yet."}
    return random.choice(filtered_qns)
@router.get("/teach/{microtopic}")
def teach(microtopic:str, difficulty:str=Query("easy"),db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    if microtopic not in microtopic_lessons:
        return {"error, the microtopic doesn't exist yet"}
    

    practice_qn=[
        q for q in question_bank
        if q["microtopic"]==microtopic
        if q["difficulty"]==difficulty
    ]
    practice_qn=random.sample(practice_qn, min(2, len(practice_qn)))
    
    accuracy=get_stage_accuracy(db, current_user.id, microtopic, difficulty)
    if accuracy>=0.7:
        if difficulty=="easy":
            suggestion="Try medium questions next"
        elif difficulty=="medium":
            suggestion="Try hard questions next"
        else:
            suggestion="Ready for Diagnose mode?"
    elif accuracy>=0.4:
        suggestion=f"Try another {difficulty} difficulty question"
    else:
        suggestion= "Review lesson again before continuing"


    return{
        "microtopic":microtopic,
        "lessons": microtopic_lessons[microtopic],
        "practice question": practice_qn,
        "suggested_next_step": suggestion
    }
def get_practice_payload(
        microtopic,
        difficulty,
        count=2
):
    practice_qns=[
        q for q in question_bank
        if q["microtopic"]==microtopic
        and q["difficulty"]==difficulty
    ]
    if not practice_qns:
        return []
    return random.sample(
        practice_qns,
        min(count, len(practice_qns))
    )
def get_easy_practice_questions(microtopic, count=2):
    filtered_qns=[
        q for q in question_bank
        if q["microtopic"]==microtopic
        and q["difficulty"]=="easy"
    ]
    if not filtered_qns:
        return []
    return random.sample(
        filtered_qns, min(count, len(filtered_qns))
    )

