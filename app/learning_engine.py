from sqlalchemy.orm import Session
from sklearn.linear_model import LogisticRegression
import pandas as pd

from app.models import (
    AttemptHistory,
    Progress,
    Overconfidence,
    User
)

from app.curriculum_graph import microtopic_lessons
from app.curriculum_graph import pattern_lessons
from app.semantic_engine import lesson_embeddings

def compute_mastery_score(records, db=None, user_id=None, microtopic=None):
    
    if not records:
        return 0
    difficulty_weight={
        "easy":1,
        "medium":2,
        "hard":3
    }
    attempt_records=[]
    if db and user_id and microtopic:
        attempt_records=db.query(
            AttemptHistory
        ).filter(
            AttemptHistory.user_id==user_id,
            AttemptHistory.microtopic==microtopic
        ).all()
    score=0
    total_weight=0
    for record in records:
        weight=difficulty_weight.get(
            record.difficulty,1
        )
        relevant_attempts=[
            a for a in attempt_records
            if a.difficulty == record.difficulty
        ]
        for attempt in relevant_attempts:
            if attempt.correct==1:
                if attempt.confidence>=4:
                    score+=1.0*weight
                else:
                    score+=0.6*weight
            else:
                if attempt.confidence>=4:
                    score=-1*weight
                else:
                    score-=0.3*weight
            total_weight+=weight
        if total_weight==0:
            return 0
        normalized_score=score/total_weight
    return max(0, min(1, normalized_score))
def predict_mastery_probability(
        model,
        easy_acc,
        medium_acc,
        hard_acc,
        attempts,
        misconception_ratio
):
    features=[[
        easy_acc,
        medium_acc,
        hard_acc,
        attempts,
        misconception_ratio
    ]]
    probability=model.predict_proba(features)[0][1]
    return float(probability)

def build_mastery_training_dataset(db):
    rows=[]
    users=db.query(User).all()
    for user in users:
        for microtopic in lesson_embeddings:
            progress_records=db.query(Progress).filter(
                Progress.user_id==user.id,
                Progress.microtopic==microtopic
            ).all()
            if not progress_records:
                continue
            difficulty_lookup={
                r.difficulty: r for r in progress_records
            }
            easy=difficulty_lookup.get("easy")
            medium=difficulty_lookup.get("medium")
            hard=difficulty_lookup.get("hard")

            easy_acc=(
                easy.correct/easy.attempts
                if easy and easy.attempts else 0
            )
            medium_acc=(
                medium.correct/medium.attempts
                if medium and medium.attempts else 0
            )
            hard_acc=(
                hard.correct/hard.attempts
                if hard and hard.attempts else 0
            )
            attempts=sum(
                r.attempts for r in progress_records
            )
            overconfidence_count=db.query(Overconfidence).filter(
                Overconfidence.user_id==user.id,
                Overconfidence.microtopic==microtopic
            ).count()
            misconception_ratio=(
                overconfidence_count/attempts
                if attempts else 0
            )
            mastery_label = 1 if (easy_acc >= 0.7 and medium_acc >= 0.7 and hard_acc >= 0.7) else 0
            rows.append({
                "easy_acc":easy_acc,
                "medium_acc":medium_acc,
                "hard_acc":hard_acc,
                "attempts":attempts,
                "misconception_ratio":misconception_ratio,
                "mastery":mastery_label
            
            })
    return pd.DataFrame(rows)


mastery_model=None
def train_mastery_model(db):
    global mastery_model
    df=build_mastery_training_dataset(db)
    if df.empty:
        return None
    X=df[[
        "easy_acc",
        "medium_acc",
        "hard_acc",
        "attempts",
        "misconception_ratio"
    ]]
    y=df["mastery"]
    mastery_model=LogisticRegression()
    mastery_model.fit(X,y)
    return mastery_model

def get_mastery(
    microtopic:str,
    db:Session,
    current_user:User
):
    records=db.query(Progress).filter(
        Progress.user_id==current_user.id,
        Progress.microtopic==microtopic
    ).all()
    if not records:
        return{
            "microtopic":microtopic,
            "mastery_score":0,
            "stage":"foundation",
            "confidence_signal":"Unknown",
            "recommendation":"start with easy"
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
    mastery_score=compute_mastery_score(
        records,
        db,
        current_user.id,
        microtopic
        )
    if easy_acc<=0.7 or easy_acc is None:
        stage="foundation"
        recommendation="Reinforce easy"
    elif medium_acc is None:
        stage="Intermediate"
        recommendation="start_medium"
    elif medium_acc<0.7:
        stage="Intermediate"
        recommendation="continue_medium"
    elif hard_acc is None:
        stage="advanced"
        recommendation="start_hard"
    elif hard_acc<0.7:
        stage="advanced"
        recommendation="start_hard"
    else:
        stage="mastered"
        recommendation="topic_mastered"

    
    return{
        "microtopic":microtopic,
        "mastery_score":round(mastery_score,2),
        "stage":stage,
        "recommendation":recommendation,
        "difficulty_accuracy":{
            "easy":easy_acc,
            "medium":medium_acc,
            "hard":hard_acc
        }
        
    }
def get_pattern_lesson(pattern):
    return pattern_lessons.get(
        pattern,
        "pattern lesson not available yet."
    )
def get_microtopic_accuracy(
    db,
    user_id,
    microtopic,
    difficulty
):

    record = db.query(Progress).filter(
        Progress.user_id == user_id,
        Progress.microtopic == microtopic,
        Progress.difficulty == difficulty
    ).first()

    if not record or record.attempts == 0:
        return None

    return record.correct / record.attempts

