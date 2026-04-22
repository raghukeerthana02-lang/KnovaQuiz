from fastapi import FastAPI
from pydantic import BaseModel
import random
from fastapi import Query
from sqlalchemy import create_engine #creates db engine with connection to db
from sqlalchemy.orm import sessionmaker #factory class that creates db session objects for interacting with db

from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import Session
from fastapi import Depends
from sqlalchemy import Boolean
from passlib.context import CryptContext


from jose import JWTError, jwt
from datetime import datetime, timedelta
from fastapi.security import OAuth2PasswordBearer
from fastapi.security import OAuth2PasswordRequestForm
import os
from dotenv import load_dotenv
from app.models import User, Progress, AttemptHistory, Overconfidence, RefreshTokenRequest

load_dotenv()

from sentence_transformers import SentenceTransformer
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics.pairwise import cosine_similarity
from app.database import Base, engine, get_db
from app.schemas import UserCreate, UserResponse, Token, ProgressResponse
from fastapi import HTTPException
from app.routers import auth
from app.security import SECRET_KEY, ALGORITHM, get_current_user
from app.routers import progress
from app.routers.progress import learning_state

from app.learning_engine import (
    compute_mastery_score,
    predict_mastery_probability,
    mastery_model,
    get_mastery
    
)
from app.semantic_engine import lesson_embeddings
from app.curriculum_graph import (
    question_bank,
    flashcard_bank,
    microtopic_lessons,
    topic_roadmap,
    concept_prerequisites,
    concept_patterns,
    pattern_lessons,
    pattern_to_microtopics,
    microtopic_descriptions
)
embedding_model= SentenceTransformer("all-miniLM-L6-v2")
if not SECRET_KEY:
    raise RuntimeError("Secret key not set in .env file")
oauth2_scheme=OAuth2PasswordBearer(tokenUrl="login")
mastery_model=None
Base.metadata.create_all(bind=engine) #has info on all tables that inherit from base
class Answer(BaseModel):
    id: int
    selected_ans: int
    confidence: int

app = FastAPI()
app.include_router(progress.router)



        
microtopic_embeddings={}
for microtopic, description in microtopic_descriptions.items():
    microtopic_embeddings[microtopic]=embedding_model.encode(description)

pattern_embeddings={}
for pattern in pattern_to_microtopics:
    pattern_embeddings[pattern]=embedding_model.encode(pattern).reshape(1,-1)

@app.get("/explain/{microtopic}")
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
def get_practice_questions(microtopic):
    filtered_qns=[
        q for q in question_bank if q["microtopic"]==microtopic
    ]
    if not filtered_qns:
        return None
    return random.choice(filtered_qns)

class UserCreate(BaseModel):
    email:str
    password:str


class UserLogin(BaseModel):
    email:str
    password:str




@app.get("/")
def home():
    return {"message": "Welcome to quizknova"}



@app.get("/adaptive_explanation/{microtopic}")
def adaptive_explanation(
    microtopic:str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    state= learning_state(
        microtopic,
        db,
        current_user
    )
    if "next_action" not in state:
        return{"No learning state"}
    
    action=state["next_action"]
    if action=="conceptual reset required":
        section="intuition"
    elif action=="re_inforce easy":
        section="definition"
    elif action in ["continue_medium","start_medium"]:
        section="example"
    elif action in ["continue_hard","start_hard_qn"]:
        section="practice"
    else:
        section="definition"
    explanation=microtopic_lessons[microtopic][section]
    return{
        "microtopic":microtopic,
        "selected_section":section,
        "explanation":explanation
    }
    


def detect_pattern_from_weak_topic(weak_microtopics):
    detected_patterns=[]
    for pattern, members in concept_patterns.items():
        overlap=set(weak_microtopics).intersection(members)
        if len(overlap)>=2:
            detected_patterns.append(pattern)
    return detected_patterns

@app.get("/weak_pattern_analysis/{topic}")
def weak_pattern_analysis(
    topic:str,
    db:Session=Depends(get_db),
    current_user:User=Depends(get_current_user)
):
    weak_microtopics=[]
    for microtopic in topic_roadmap.get(topic,[]):
        state=learning_state(
            microtopic,
            db,
            current_user
        )
        if state.get("misconception_risk")=="high":
            weak_microtopics.append(microtopic)
    detected_patterns=detect_pattern_from_weak_topic(
        weak_microtopics
    )
    return{
        "weak_microtopics":weak_microtopics,
        "detected_pattern":detected_patterns
    }


def find_related_microtopics(target_microtopic, top_k=2):
    if target_microtopic not in microtopic_embeddings:
        return []
    target_vector=microtopic_embeddings[target_microtopic]
    scores=[]
    for microtopic, vector in microtopic_embeddings.items():
        if microtopic==target_microtopic:
            continue
        score=cosine_similarity(
            target_vector.reshape(1,-1),
            vector.reshape(1,-1)
        )[0][0]
        scores.append((microtopic, score))
    scores.sort(key=lambda x:x[1],reverse=True)
    return [topic for topic, _ in scores[:top_k]]

@app.get("/semantic_reinforcements/{topic}")
def semantic_reinforcements(
    topic:str,
    db:Session=Depends(get_db),
    current_user:User=Depends(get_current_user)

):
    weak_microtopics=[]
    for microtopic in topic_roadmap.get(topic,[]):
        state=learning_state(
            microtopic,
            db,
            current_user
        )
        if state.get("misconception_risk")=="high":
            weak_microtopics.append(microtopic)
    recommendations={}
    for weak_topic in weak_microtopics:
        prerequisites=get_prerequisite_recommendations(
            weak_topic
        )
        if prerequisites:
            recommendations[weak_topic]={
                "type":"prerequisite_repair",
                "suggestions":prerequisites
            }
        else:
            recommendations[weak_topic]={
                "type":"semantic_neighbor",
                "suggestions":find_related_microtopics(
                    weak_topic
                )
            }

        
    return{
        "weak_microtopics":weak_microtopics,
        "recommended_reviews":recommendations
    }
    


def get_pattern_lesson(pattern):
    return pattern_lessons.get(
        pattern,
        "pattern lesson not available yet."
    )

def qualifies_for_interview_mode(db, current_user, topic):
    microtopics=topic_roadmap.get(topic,[])
    if not microtopics:
        return False
    for microtopic in microtopics:
        records=db.query(Progress).filter(
            Progress.user_id==current_user.id,
            Progress.microtopic==microtopic
        ).all()
        if not records:
            return False
        difficulty_lookup={
            r.difficulty: r for r in records
        }
        easy=difficulty_lookup.get("easy")
        medium=difficulty_lookup.get("medium")
        hard=difficulty_lookup.get("hard")
        if not easy or easy.attempts==0:
            return False
        easy_acc=easy.correct/easy.attempts
        if easy_acc<0.5:
            return True
        if not medium or medium.attempts==0:
            return False
        medium_acc=medium.correct/medium.attempts
        if medium_acc<0.2:
            return False
        if not hard or hard.attempts==0:
            return False
        state=learning_state(
            microtopic,
            db,
            current_user
        )
        if state.get("misconception_risk")=="high":
            return False
    return True
        

def retrieve_pattern_explanation(pattern):
    microtopics=pattern_to_microtopics.get(pattern,[])
    best_section=None
    best_score=-1
    best_text=None
    for microtopic in microtopics:
        for section, embedding in lesson_embeddings[microtopic].items():
            score=cosine_similarity(
                pattern_embeddings[pattern].reshape(1,-1),
                embedding.reshape(1,-1)
            )[0][0]
            if score>best_score:
                best_score=score
                best_section=section
                best_text=microtopic_lessons[microtopic][section]
    return{
        "section":best_section,
        "explanation":best_text,
        "score":float(best_score)
    }

@app.get("/next_action/{topic}")
def next_action_router(
    topic:str,
    db: Session=Depends(get_db),
    current_user: User=Depends(get_current_user)
):
    if topic not in topic_roadmap:
        return {
            "status":"Unknown_topic"
            }
    
    weak_microtopics=[]
    for microtopic in topic_roadmap.get(topic, []):
        state=learning_state(
            microtopic,
            db,
            current_user
        )
        if state.get("misconception_risk")=="high":
            weak_microtopics.append(microtopic)
    detected_patterns=detect_pattern_from_weak_topic(weak_microtopics)
    if detected_patterns:
        pattern=detected_patterns[0]
        lesson_data=retrieve_pattern_explanation(pattern)
        return{
            "recommended_action":"teach_pattern",
            "pattern":pattern,
            "lesson":lesson_data["explanation"],
            "selected_section":lesson_data["section"],
            "score":lesson_data["score"],
            "reason":"Concept-cluster misconception detected"
        }

    for microtopic in topic_roadmap[topic]: # easy check
        state=learning_state(
            microtopic,
            db,
            current_user
        )
        if state.get("misconception_risk")=="high":
            explanation_payload = get_semantic_explanation_payload(
                microtopic,
                db,
                current_user
            )
            return{
                "recommended_action":"teach",
                "microtopic":microtopic,
                "reason":"High misconception risk detected",
                "explanation": explanation_payload
            }
    for microtopic in topic_roadmap[topic]:
        mastery=get_mastery(
            microtopic,
            db,
            current_user
        )
        if mastery["stage"]=="Intermediate":
            practice_questions=get_practice_payload(
                microtopic,
                "medium"
            )
            return{
                "recommended_action":"Practice_medium",
                "microtopic":microtopic,
                "reason":"Application practice needed",
                "questions":practice_questions
            }
    for microtopic in topic_roadmap[topic]:
        mastery=get_mastery(
            microtopic,
            db,
            current_user
        )
        if mastery["stage"]=="foundation":
            explanation_payload = get_semantic_explanation_payload(
                microtopic,
                db,
                current_user
            )
            return{
                "recommended_action":"teach",
                "microtopic":microtopic,
                "reason":"Foundation not strong yet",
                "explanation": explanation_payload
            }

    for microtopic in topic_roadmap[topic]:
        state=learning_state(
            microtopic,
            db,
            current_user
        )
        if state.get("status")=="no_attempts":
            explanation_payload = get_semantic_explanation_payload(
                microtopic,
                db,
                current_user
            )
            return{
                "recommended_action":"teach",
                "microtopic":microtopic,
                "reason":"Learner has not attempted this topic yet",
                "explanation": explanation_payload
            }
    
    for microtopic in topic_roadmap[topic]:
        mastery=get_mastery(
            microtopic,
            db,
            current_user
        )
        if mastery["stage"]=="advanced":
            practice_questions=get_practice_payload(
                microtopic,
                "hard"
            )
            return{
                "recommended_action":"Practice_hard",
                "microtopic":microtopic,
                "reason":"Advanced reasoning practice needed",
                "questions":practice_questions
            }
    if qualifies_for_interview_mode(
        db,
        current_user,
        topic
    ):
        interview_questions=get_interview_questions(topic)
        return{
            "recommended_action":"Interview mode",
            "reason":"All microtopics mastered",
            "questions":interview_questions
        }


    return{
        "recommended_action":"practice",
        "reason":"Continue strengthening topic"
    }

def get_prerequisite_recommendations(microtopic):
    return concept_prerequisites.get(
        microtopic,[]
    )

def get_interview_questions(topic, count=2):
    topic_microtopics=topic_roadmap.get(topic,[])
    interview_pool=[
        q for q in question_bank
        if q["microtopic"] in topic_microtopics
        and q["difficulty"]=="hard"
    ]
    if not interview_pool:
        return []
    return random.sample(
        interview_pool,
        min(count,len(interview_pool))
    )


def stage_to_query(stage):
    mapping={
        "foundation":"basic definition simple explanation",
        "misconception":"intuitive conceptual explanation",
        "intermediate":"worked example explanation",
        "advanced":"practice challenge application"
    }
    return mapping.get(stage,"basic explanation")

@app.get("/semantic_explanation/{microtopic}")
def semantic_explanation(
    microtopic:str,
    db:Session=Depends(get_db),
    current_user:User=Depends(get_current_user)
):
    if microtopic not in microtopic_lessons:
        return{"Unknown microtopic"}
    mastery=learning_state(
        microtopic,
        db,
        current_user
    )
    stage=mastery.get("stage","foundation")
    query_text=stage_to_query(stage)
    query_embedding=embedding_model.encode(query_text)
    best_section=None
    best_score=-1
    for section, section_embedding in lesson_embeddings[microtopic].items():
        score=cosine_similarity(
            query_embedding,
            section_embedding
        )
        if score>best_score:
            best_score=score
            best_section=section
    return{
        "microtopic":microtopic,
        "stage":stage,
        "selected_section":best_section,
        "explanation":"explanation"
    }

@app.get("/semantic_search")
def semantic_search(query:str):
    query_embedding=embedding_model.encode(query)
    best_microtopic=None
    best_section=None
    best_score=-1
    for microtopic in lesson_embeddings:
        for section in lesson_embeddings[microtopic]:
            section_embedding=lesson_embeddings[microtopic][section]
            score=cosine_similarity(
                query_embedding,
                section_embedding
            )
            if score>best_score:
                best_score=score
                best_section=section
                best_microtopic=microtopic
    return{
        "query":query,
        "best_match":{
            "microtopic":best_microtopic,
            "section":best_section,
            "score":round(float(best_score),4),
            "content":microtopic_lessons[best_microtopic][best_section]
        }
    }
def get_semantic_explanation_payload(
        microtopic,
        db,
        current_user
):
    state=learning_state(
        microtopic,
        db,
        current_user
    )
    mastery=get_mastery(
        microtopic,
        db,
        current_user
    )
    stage=mastery.get("stage","foundation")
    misconception_risk=state.get(
        "misconception_risk",
        "low"
    )
    semantic_query=generate_learning_query(
        stage,
        misconception_risk
    )
    query_embedding=embedding_model.encode(
        semantic_query
    )
    best_section=None
    best_score=-1
    for section, section_embedding in lesson_embeddings[microtopic].items():
        score=cosine_similarity(
            query_embedding,
            section_embedding
        )
        if score>best_score:
            best_score=score
            best_section=section
    return{
        "selected_section":best_section,
        "score":round(float(best_score),4),
        "explanation":microtopic_lessons[microtopic][best_section]
    }


def generate_learning_query(stage, misconception_risk):
    if misconception_risk=="high":
        return "intuitive conceptual explanation simple clarification"
    if stage=="foundation":
        return "basic definition simple explanation"
    if stage=="Intermediate":
        return "worked example explanation step by step"
    if stage=="advanced":
        return "practice challenge application reasoning"
    return "basic explanation"

@app.get("/next_explanation/{microtopic}")
def next_explanation(
    microtopic:str,
    db: Session=Depends(get_db),
    current_user: User=Depends(get_current_user)
):
    if microtopic not in microtopic_lessons:
        return{"Unknown microtopic"}
    state=learning_state(
        microtopic,
        db,
        current_user
    )
    mastery=get_mastery(
        microtopic,
        db,
        current_user
    )
    stage=mastery.get("stage","foundation")
    misconception_risk=state.get("misconception_risk","low")
    semantic_query=generate_learning_query(
        stage,
        misconception_risk
    )
    query_embedding=embedding_model.encode(
        semantic_query
    )
    best_section=None
    best_score=-1
    for section, section_embedding in lesson_embeddings[microtopic].items():
        score=cosine_similarity(
            query_embedding,
            section_embedding
        )
        if score>best_score:
            best_score=score
            best_section=section
    explanation=microtopic_lessons[microtopic][best_section]
    return{
        "microtopic":microtopic,
        "stage":stage,
        "misconception_risk":misconception_risk,
        "selected_section": best_section,
        "semantic_query_used": semantic_query,
        "score": round(float(best_score),4),
        "explanation":explanation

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


@app.get("/question")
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



@app.post("/submit")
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
        "overconfidence detected": overconfidence,
        "topic_performance": {
            topic: performance
        }
    }
@app.get("/guide/{topic}")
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

@app.get("/teach/{microtopic}")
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
@app.get("/practice/{microtopic}")
def practice(microtopic:str, difficulty:str=Query(None)):
    filtered_qns=[q for q in question_bank if q["microtopic"]==microtopic and 
    (difficulty is None or q["difficulty"]==difficulty)]
    if not filtered_qns:
        return{"No practice questions available yet."}
    return random.choice(filtered_qns)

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

@app.get("/recommend_next_step/{topic}")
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


@app.get("/flashcards")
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

@app.get("/diagnose")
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

app.include_router(auth.router)
