from fastapi import Depends, APIRouter
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Progress
from app.security import get_current_user
from app.learning_engine import get_microtopic_accuracy


from app.curriculum_graph import (
    microtopic_lessons,
    topic_roadmap,
    question_bank
)

router=APIRouter()
@router.get("/guide/{topic}")
def guide(
    topic: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if topic not in topic_roadmap:
        return {"No roadmap yet"}

    roadmap = topic_roadmap[topic]
    weak_first = []

    for microtopic in roadmap:

        record = db.query(Progress).filter(
            Progress.user_id == current_user.id,
            Progress.microtopic == microtopic,
            Progress.difficulty == "easy"
        ).first()

        if record and record.attempts > 0:

            accuracy = record.correct / record.attempts

            if accuracy < 0.7:
                weak_first.append(microtopic)

    remaining = [m for m in roadmap if m not in weak_first]

    return {
        "topic": topic,
        "adaptive_roadmap": weak_first + remaining
    }
@router.get("/recommend_next_step/{topic}")
def recommend_next_step(
    topic: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    microtopics = topic_roadmap.get(topic, [])

    for microtopic in microtopics:

        easy_acc = get_microtopic_accuracy(
            db,
            current_user.id,
            microtopic,
            "easy"
        )

        if easy_acc is not None and easy_acc < 0.7:

            return {
                "recommendation": "Teach Mode",
                "reason": f"Weak foundation detected in {microtopic}"
            }

    for microtopic in microtopics:

        medium_acc = get_microtopic_accuracy(
            db,
            current_user.id,
            microtopic,
            "medium"
        )

        if medium_acc is not None and medium_acc < 0.7:

            return {
                "recommendation": "Practice Medium questions",
                "reason": f"Application weak in {microtopic}"
            }

    for microtopic in microtopics:

        hard_acc = get_microtopic_accuracy(
            db,
            current_user.id,
            microtopic,
            "hard"
        )

        if hard_acc is not None and hard_acc < 0.7:

            return {
                "recommendation": "Practice Hard questions",
                "reason": f"Advanced reasoning weak in {microtopic}"
            }

    return {
        "recommendation": "Interview Mode",
        "reason": "Strong performance across all microtopics"
    }
@router.get("/diagnose")
def diagnose(
    topic: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if topic not in topic_roadmap:

        return {"topic not found"}

    microtopics = topic_roadmap[topic]

    weak_microtopics = []

    for microtopic in microtopics:

        record = db.query(Progress).filter(
            Progress.user_id == current_user.id,
            Progress.microtopic == microtopic,
            Progress.difficulty == "easy"
        ).first()

        if record and record.attempts > 0:

            accuracy = record.correct / record.attempts

            if accuracy < 0.7:

                weak_microtopics.append(microtopic)

    if not weak_microtopics:

        return {
            "status": "No diagnostic needed",
            "message": "Learner ready for higher level practice"
        }

    diagnostic_questions = []

    for microtopic in weak_microtopics:

        questions = [

            q for q in question_bank

            if q["microtopic"] == microtopic
            and q["difficulty"] == "medium"
        ]

        diagnostic_questions.extend(questions[:2])

    return {
        "topic": topic,
        "diagnostic_microtopics": weak_microtopics,
        "questions": diagnostic_questions
    }
@router.get("/explain/{microtopic}")
def explain_microtopic(microtopic:str):
    if microtopic not in microtopic_lessons:
        return{
            "status":"unknown_microtopic"
        }
    lesson_text=microtopic_lessons[microtopic]
    return{
        "microtopic": microtopic,
        "explanation":lesson_text
    }
