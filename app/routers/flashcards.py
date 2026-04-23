from fastapi import Depends, APIRouter
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Progress
from app.security import get_current_user
from app.curriculum_graph import flashcard_bank
from app.models import Overconfidence
router=APIRouter()
@router.get("/flashcards")
def generate_flashcards(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    targeted_cards = {}

    records = db.query(Progress).filter(
        Progress.user_id == current_user.id
    ).all()

    for record in records:

        if record.attempts == 0:
            continue

        accuracy = record.correct / record.attempts

        if accuracy < 0.7:

            if record.microtopic in flashcard_bank:

                targeted_cards[record.microtopic] = {
                    "level": record.difficulty,
                    "cards": flashcard_bank[record.microtopic]
                }

    overconfidence_records = db.query(
        Overconfidence
    ).filter(
        Overconfidence.user_id == current_user.id
    ).all()

    for record in overconfidence_records:

        if record.microtopic in flashcard_bank:

            targeted_cards[record.microtopic] = {
                "level": "misconception",
                "cards": flashcard_bank[record.microtopic]
            }

    if not targeted_cards:

        return {
            "status": "No flashcards needed",
            "reason": "Learner performing well"
        }

    return targeted_cards

