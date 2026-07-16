from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Progress, AttemptHistory, Overconfidence
from app.security import get_current_user
from app.learning_engine import train_mastery_model
from app.curriculum_graph import topic_roadmap
from app.schemas import ProgressResponse

from app.learning_engine import (
    
    compute_mastery_score,
    predict_mastery_probability,
    mastery_model,

    get_mastery
    
)
from app.curriculum_graph import topic_roadmap
router=APIRouter()


@router.get("/progress", response_model=ProgressResponse)
def progress(db:Session=Depends(get_db), current_user:User=Depends(get_current_user)):
    records=db.query(Progress).filter(
        Progress.user_id==current_user.id
    ).all()
    microtopic_progress={}
    weak_microtopics=[]
    topic_progress={}
    for record in records:
        microtopic=record.microtopic
        difficulty=record.difficulty
        attempts=record.attempts
        correct=record.correct
        if microtopic not in microtopic_progress:
            microtopic_progress[microtopic]={
                "easy":{"attempts":0, "correct":0},
                "medium":{"attempts":0, "correct":0},
                "hard":{"attempts":0, "correct":0}
            }
        microtopic_progress[microtopic][difficulty]={
            "attempts":attempts,
            "correct":correct
        }
        if attempts>0:
            accuracy=correct/attempts
            if accuracy<0.7:
                weak_microtopics.append(
                    f"{microtopic} ({difficulty})"
                )
    overconfidence_records=db.query(Overconfidence).filter(
        Overconfidence.user_id==current_user.id
    ).all()
    overconfidence_topics=list(set(
        r.microtopic for r in overconfidence_records
    ))
    return{
        "topic_progress": topic_progress,
        "microtopic_progress": microtopic_progress,
        "weak_microtopics": weak_microtopics,
        "overconfidence_topics":overconfidence_topics
    }
@router.get("/mastery/{microtopic}")
@router.get("/learning_state/{microtopic}")
def learning_state(
    microtopic:str,
    db:Session=Depends(get_db),
    current_user:User=Depends(get_current_user)
):

    records=db.query(Progress).filter(
        Progress.user_id==current_user.id,
        Progress.microtopic==microtopic
    ).all()
    if not records:
        return{
            "microtopic":microtopic,
            "status":"no_attempts",
            "next_action":"start_easy"
        }
    difficulty_lookup={
        r.difficulty: r for r in records
    }
    def accuracy(record):
        if not record or record.attempts==0:
            return None
        return record.correct/record.attempts
    easy_acc=accuracy(difficulty_lookup.get("easy"))
    medium_acc=accuracy(difficulty_lookup.get("medium"))
    hard_acc=accuracy(difficulty_lookup.get("hard"))
    attempt_records=db.query(AttemptHistory).filter(
        AttemptHistory.user_id==current_user.id,
        AttemptHistory.microtopic==microtopic
    ).all()
    import math
    weighted_wrong=0
    weighted_high_conf_wrong=0
    attempt_records=sorted(
        attempt_records,
        key=lambda x:x.created_at,
        reverse=True
    )
    for idx, r in enumerate(attempt_records):
        weight=math.exp(-idx)
        if r.correct==0:
            weighted_wrong+=weight
        if r.confidence>=4:
            weighted_high_conf_wrong+=weight
    misconception_ratio=0
    if weighted_wrong>0:
        misconception_ratio=(
            weighted_high_conf_wrong/weighted_wrong
        )

    if misconception_ratio > 0.6:
        misconception_risk = "high"
    elif misconception_ratio > 0.3:
        misconception_risk = "medium"
    else:
        misconception_risk = "low"

    total_attempts=sum(
        r.attempts for r in records
    )
    if mastery_model:
        mastery_probability=predict_mastery_probability(
            mastery_model,
            easy_acc or 0,
            medium_acc or 0,
            hard_acc or 0,
            total_attempts,
            misconception_ratio
        )
    else:
        mastery_probability = easy_acc or 0
    
    if mastery_probability<0.4:
        if misconception_ratio=="high":
            next_action="conceptual_reset_required"
        else:
            next_action="reinforce_easy"

    elif mastery_probability<0.7:
        if medium_acc is None:
            next_action="start_medium"
        elif misconception_ratio=="high":
            next_action="targeted_remediation"
        else:
            next_action="continue_medium"
    elif mastery_probability<0.85:
        if hard_acc is None:
            next_action="start_hard"
        
        else:
            next_action="continue_hard"

    else:
        next_action="microtopic_mastered"

    return {
        "microtopic": microtopic,

        "difficulty_accuracy": {
            "easy": easy_acc,
            "medium": medium_acc,
            "hard": hard_acc
        },

        "misconception_risk": misconception_risk,
        "mastery_probability":mastery_probability,
        "next_action": next_action
    }
@router.get("/train_mastery_model")
def train_model_endpoint(
    db:Session=Depends(get_db)
):
    global mastery_model
    mastery_model=train_mastery_model(db)
    if mastery_model is None:
        return{"status":"No training data"}
    return{
        "status":"model_trained",
     
    }
@router.get("/topic_mastery/{topic}")
def topic_mastery(
    topic:str,
    db:Session=Depends(get_db),
    current_user:User=Depends(get_current_user)
):
    if topic not in topic_roadmap:
        return{
            "topic":topic,
            "status":"unknown topic"
        }
    microtopics=topic_roadmap[topic]
    topic_results={}
    total_score=0
    counted_microtopics=0
    for microtopic in microtopics:
        records=db.query(Progress).filter(
            Progress.user_id==current_user.id,
            Progress.microtopic== microtopic
        ).all()
        if not records:
            topic_results[microtopic]={
                "status":"Not_attempted",
                "mastery_score":None
            }
            continue
        mastery_score=compute_mastery_score(records, db, current_user.id, microtopic)
        topic_results[microtopic]={
            "status":"attempted",
            "mastery_score":round(mastery_score,2)
        }
    if counted_microtopics==0:
        overall_mastery=0
    else:
        overall_mastery=total_score/counted_microtopics
    if overall_mastery>=0.8:
        stage="strong"
    elif overall_mastery>=0.5:
        stage="developing"
    else:
        stage="weak"
    return{
        "topic":topic,
        "overall_mastery_score":round(overall_mastery,2),
        "stage":stage,
        "microtopic_breakdown":topic_results
        }
@router.get("/weak_topics")
def weak_topics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    weak = []

    records = db.query(Progress).filter(
        Progress.user_id == current_user.id
    ).all()

    topic_accuracy = {}

    for record in records:

        topic = record.microtopic

        if topic not in topic_accuracy:

            topic_accuracy[topic] = {
                "correct": 0,
                "attempts": 0
            }

        topic_accuracy[topic]["correct"] += record.correct
        topic_accuracy[topic]["attempts"] += record.attempts

    for topic in topic_accuracy:

        correct = topic_accuracy[topic]["correct"]
        total = topic_accuracy[topic]["attempts"]

        if total == 0:
            continue

        accuracy = correct / total

        if accuracy < 0.6:

            weak.append(topic)

    return {"weak_topics": weak}
