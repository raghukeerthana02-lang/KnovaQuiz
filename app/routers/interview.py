from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.security import get_current_user
from app.models import User
from app.curriculum_graph import topic_roadmap, question_bank
from app.learning_engine import get_mastery


router = APIRouter()


def qualifies_for_interview_mode(db, user_id, topic):

    microtopics = topic_roadmap.get(topic, [])

    if not microtopics:
        return False

    for microtopic in microtopics:

        mastery = get_mastery(
            microtopic,
            db,
            type("UserObj", (), {"id": user_id})
        )

        if mastery["stage"] != "mastered":
            return False

    return True


def get_interview_questions(topic):

    topic_microtopics = topic_roadmap.get(topic, [])

    interview_pool = [
        q for q in question_bank
        if q["microtopic"] in topic_microtopics
        and q["difficulty"] == "hard"
    ]

    return interview_pool[:2]


@router.get("/interview_mode/{topic}")
def interview_mode(
    topic: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    if not qualifies_for_interview_mode(
        db,
        current_user.id,
        topic,
    ):
        return {
            "recommended_action": "practice_more",
            "reason": "Not ready for interview mode yet",
        }

    questions = get_interview_questions(topic)

    return {
        "recommended_action": "Interview mode",
        "reason": "All microtopics mastered",
        "questions": questions,
    }

