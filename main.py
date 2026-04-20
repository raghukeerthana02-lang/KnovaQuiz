from fastapi import FastAPI
from pydantic import BaseModel
import random
from fastapi import Query
from sqlalchemy import create_engine #creates db engine with connection to db
from sqlalchemy.orm import sessionmaker #factory class that creates db session objects for interacting with db
from sqlalchemy import Column, String, Integer #used to determine table cols
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import Session
from fastapi import Depends
from sqlalchemy import Boolean
from passlib.context import CryptContext
from pydantic import BaseModel
from sqlalchemy.sql import func
from sqlalchemy import DateTime
from jose import JWTError, jwt
from datetime import datetime, timedelta
from fastapi.security import OAuth2PasswordBearer
from fastapi.security import OAuth2PasswordRequestForm
import os
from dotenv import load_dotenv
from sentence_transformers import SentenceTransformer
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


load_dotenv()

embedding_model= SentenceTransformer("all-miniLM-L6-v2")

def get_db(): #provide db session for routes
    db=SessionLocal()
    try:
        yield db #returns session to route handlers, route uses db to query database
    finally:#even if error occurs, this block runs
        db.close()#closes db connection

SECRET_KEY=os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise RuntimeError("Secret key not set in .env file")
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_DAYS= 7

oauth2_scheme=OAuth2PasswordBearer(tokenUrl="login")

def create_access_token(data:dict): #takes user info, adds expiry, encrypts it, returns login token
    to_encode=data.copy()
    expire=datetime.utcnow()+timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )
    to_encode.update({"exp":expire})
    encoded_jwt=jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )
    return encoded_jwt

def create_refresh_token(data:dict):
    to_encode=data.copy()
    expire=datetime.utcnow()+timedelta(
        days=REFRESH_TOKEN_EXPIRE_DAYS
    )
    to_encode.update({"exp":expire})
    encoded_jwt=jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )
    return encoded_jwt

mastery_model=None


Base=declarative_base() #base class that all your db models will inherit from
class Progress(Base):
    __tablename__="progress"
    id=Column(Integer, primary_key=True, index=True)
    microtopic=Column(String, index=True)
    difficulty=Column(String)
    attempts=Column(Integer, default=0)
    correct=Column(Integer,default=0)
    user_id=Column(Integer, index=True)


class AttemptHistory(Base):
    __tablename__="attempt_history"
    id = Column(Integer, primary_key=True)
    microtopic = Column(String, index=True)
    difficulty = Column(String, index=True)
    correct = Column(Integer)
    confidence = Column(Integer)
    user_id=Column(Integer, index=True)
    created_at=Column(DateTime(timezone=True), server_default=func.now())

class Overconfidence(Base):
    __tablename__="overconfidence"
    id=Column(Integer,primary_key=True)
    microtopic=Column(String, index=True)
    user_id=Column(Integer, index=True)

class User(Base):
    __tablename__="users"
    id=Column(Integer, primary_key=True, index=True)
    name=Column(String)
    email=Column(String, unique=True,index=True)
    hashed_password=Column(String)
    is_active=Column(Boolean, default=True)
    created_at=Column(DateTime(timezone=True), server_default=func.now())

class RefreshTokenRequest(BaseModel):
    refresh_token:str


pwd_context=CryptContext(
    schemes=["argon2"],
    deprecated="auto"
)
def hash_password(password:str):
    return pwd_context.hash(password[:72])
def verify_password(password, hashed_password):
    return pwd_context.verify(password, hashed_password)

DATABASE_URL="sqlite:///./knovaquiz.db"
engine=create_engine(
    DATABASE_URL, connect_args={"check_same_thread":False}
)
SessionLocal=sessionmaker(
    autocommit=False, #Changes won't be automatically committed to the database
    autoflush=False, #Changes won't be automatically flushed to the database before queries
    bind=engine
)

Base.metadata.create_all(bind=engine) #has info on all tables that inherit from base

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
        "difficulty":"easy",
        "microtopic":"addition"
    },
    {
        "id": 2,
        "question": "what is 4+5?",
        "options": [2, 3, 4, 9],
        "answer": 9,
        "topic": "math_basics",
        "difficulty":"easy",
        "microtopic":"addition"

        
    },
    {
        "id": 3,
        "question": "what is 9+10?",
        "options": [2, 3, 19, 5],
        "answer": 19,
        "topic": "math_basics",
        "difficulty":"medium",
        "microtopic":"addition"

    },
    
    {
        "id": 4,
        "question": "what is 5+10?",
        "options": [2, 3, 4, 15],
        "answer": 15,
        "topic": "math_basics",
        "difficulty":"medium",
        "microtopic":"addition"
    },
    {
        "id": 5,
        "question": "what is 3-1?",
        "options": [2, 3, 4, 5],
        "answer": 2,
        "topic": "math_basics",
        "difficulty":"easy",
        "microtopic":"subtraction"
    },
    {
        "id": 6,
        "question": "what is 2x9?",
        "options": [2, 3, 4, 5, 18],
        "answer": 18,
        "topic": "math_basics",
        "difficulty":"hard",
        "microtopic":"multiplication"
    },
    {
        "id": 7,
        "question": "what is 19+10?",
        "options": [2, 3, 29, 5],
        "answer": 29,
        "topic": "math_basics",
        "difficulty":"hard",
        "microtopic":"addition"

    },
    {
        "id": 8,
        "question": "what is 8 - 3?",
        "options": [4,5,6,7],
        "answer": 5,
        "topic": "math_basics",
        "difficulty": "medium",
        "microtopic": "subtraction"
    }

]
flashcard_bank={ # we later replace with
    "addition": [
        "Addition combines two or more numbers",
        "Example: 2 + 3 = 5"
    ],

    "subtraction": [
        "Subtraction removes quantity",
        "Example: 5 − 2 = 3"
    ],

    "multiplication": [
        "Multiplication is repeated addition",
        "Example: 3 × 4 = 12"
    ],

    "division": [
        "Division splits numbers equally",
        "Example: 12 ÷ 4 = 3"
    ]
}

topic_roadmap = {
    "math_basics":[
        "addition",
        "subtraction",
        "multiplication",
        "division"
    ],
    "dsa":[
        "arrays",
        "time complexity",
        "recursion",
        "linked list"
    ]
}

microtopic_lessons = {

    "addition": {
        "definition": "Addition combines two or more numbers to make a total.",
        "intuition": "Think of putting objects together into one group.",
        "example": "Example: 2 + 3 = 5",
        "practice": "Try solving: 7 + 6 = ?"
    },

    "subtraction": {
        "definition": "Subtraction removes one number from another.",
        "intuition": "Think of taking objects away from a group.",
        "example": "Example: 5 - 2 = 3",
        "practice": "Try solving: 9 - 4 = ?"
    },

    "multiplication": {
        "definition": "Multiplication is repeated addition.",
        "intuition": "3 × 4 means adding 3 four times.",
        "example": "Example: 3 × 4 = 12",
        "practice": "Try solving: 6 × 5 = ?"
    },

    "division": {
        "definition": "Division splits a number into equal parts.",
        "intuition": "Think of sharing items equally among people.",
        "example": "Example: 12 ÷ 4 = 3",
        "practice": "Try solving: 15 ÷ 3 = ?"
    }

}

microtopic_descriptions={
    "addition":"combining quantities together total sum arithmetic numbers",
    "subtraction":"removing quantities difference arithmetic numbers",
    "multiplication":"repeated addition scaling quantities arithmetic numbers",
    "division":"splitting quantities equal group arithmetic numbers"
}

concept_prerequisites={
    "addition":[],
    "subtraction":["addition"],
    "multiplication":["addition"],
    "division":["multiplication"]
}

concept_patterns={
    "arithmetic_composition":[
        "addition",
        "multiplication",
        "division"
    ],
    "inverse_operations":[
        "addition",
        "subtraction"
    ]
}

pattern_lessons={
    "arithmetic_composition":
        "Arithmetic composition means combining operations step-by-step. Example: (3 + 2) × 4 requires solving addition first, then multiplication.",
    "inverse_operations":
        "Inverse operations undo each other. Example: addition and subtraction reverse each other’s effect."
}

pattern_to_microtopics={
    "arithmetic_composition":[
        "addition",
        "multiplication"
    ]
}

lesson_embeddings={}
for microtopic, sections in microtopic_lessons.items():
    lesson_embeddings[microtopic]={}
    for section_name, section_text in sections.items():
        lesson_embeddings[microtopic][section_name]=\
            embedding_model.encode(section_text)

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
@app.post("/signup")
def signup(user:UserCreate, db:Session=Depends(get_db)):
    existing_user=db.query(User).filter(
        User.email==user.email
    ).first()
    if existing_user:
        return{"Email already registered"}
    hashed_pw=hash_password(user.password)
    new_user=User(
        email=user.email,
        hashed_password=hashed_pw
        )
    db.add(new_user)
    db.commit()
    return{"User created successfully"}

class UserLogin(BaseModel):
    email:str
    password:str

@app.post("/login")
def login(form_data:OAuth2PasswordRequestForm=Depends(), db:Session=Depends(get_db)):
    db_user=db.query(User).filter(
        User.email==form_data.username
    ).first()
    if not db_user:
        return{"invalid email"}
    if not verify_password(
        form_data.password,
        db_user.hashed_password
    ):
        return{"invalid password"}
    access_token=create_access_token(
        data={"sub":db_user.email,"type": "access"}
    )
    refresh_token=create_refresh_token(
        data={"sub":db_user.email}
    )
    return{
        "access_token":access_token,
        "refresh_token":refresh_token,
        "token_type":"bearer"
    }

def get_current_user(  #reads jwt token, decodes mail inside token, finds user in db, returns user obj
        token:str=Depends(oauth2_scheme),
        db:Session=Depends(get_db)
):
    credential_exception=Exception("invalid token")
    try:
        payload=jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )
        email=payload.get("sub")
        if email is None:
            raise credential_exception
        token_type=payload.get("type")
        if token_type!="access":
            raise credential_exception
    except JWTError:
        raise credential_exception
    user=db.query(User).filter(
        User.email==email
    ).first()
    if user is None:
        raise credential_exception
    return user


@app.get("/")
def home():
    return {"message": "Welcome to quizknova"}

@app.get("/me")
def read_users(current_user:User=Depends(get_current_user)):
    return current_user.email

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
    
Tfidf_vectorizer=TfidfVectorizer()
microtopic_keys=list(microtopic_descriptions.keys())
microtopic_vectors=Tfidf_vectorizer.fit_transform(
    microtopic_descriptions.values()
)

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
   
    if target_microtopic not in microtopic_keys:
        return []
    idx=microtopic_keys.index(target_microtopic)
    from sklearn.metrics.pairwise import cosine_similarity as sklearn_cosine_similarity
    similarities=sklearn_cosine_similarity(
        microtopic_vectors[idx],
        microtopic_vectors
    ).flatten()
    scored=list(zip(microtopic_keys, similarities)) #list of tuples microtopic_name, similarity_score
    scored.sort(
        key=lambda x:x[1], #sort by second elem of each item in scored list
        reverse=True
    )
    related=[
        topic
        for topic, score in scored[1:top_k+1]
    ]
    return related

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

def build_mastery_training_dataset(db):
    rows=[]
    users=db.query(User).all()
    for user in users:
        for microtopic in lesson_embeddings.keys():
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
            mastery_label=1 if easy_acc >=0.85 else 0
            rows.append({
                "easy_acc":easy_acc,
                "medium_acc":medium_acc,
                "hard_acc":hard_acc,
                "attempts":attempts,
                "misconception_ratio":misconception_ratio,
                "mastery":mastery_label
            
            })
    return pd.DataFrame(rows)

def train_mastery_model(db):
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
    model=LogisticRegression()
    model.fit(X,y)
    return model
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

@app.get("/train_mastery_model")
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

@app.get("/mastery/{microtopic}")
def get_mastery(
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

@app.post("/refresh") #refresh endpoint called, new token issued, session continues silently
def refresh_access_token(
    request:RefreshTokenRequest,
    db:Session=Depends(get_db)
):
    credential_exception=Exception("Invalid refresh token")
    try:
        payload=jwt.decode(
            request.refresh_token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )
        token_type=payload.get("type")
        if token_type!="refresh":
            raise credential_exception
        email=payload.get("sub")
        if email is None:
            raise credential_exception
    except JWTError:
        raise credential_exception
    user=db.query(User).filter(
        User.email==email
    ).first()
    if user is None:
        raise credential_exception
    new_access_token=create_access_token(
        data={"sub":email, "type":"access"}
    )
    return{
        "access_token":new_access_token,
        "token_type":"bearer"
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

@app.get("/learning_state/{microtopic}")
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
    global mastery_model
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

@app.get("/weak_topics")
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
@app.get("/topic_mastery/{topic}")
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
                "master_score":None
            }
            continue
        mastery_score=compute_mastery_score(records)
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

@app.get("/progress")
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

