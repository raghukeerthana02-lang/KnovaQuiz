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

def get_db(): #provide db session for routes
    db=SessionLocal()
    try:
        yield db #returns session to route handlers, route uses db to query database
    finally:#even if error occurs, this block runs
        db.close()#closes db connection

SECRET_KEY="supersecretkeybro_change_this_later"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=60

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

Base=declarative_base() #base class that all your db models will inherit from
class Progress(Base):
    __tablename__="progress"
    id=Column(Integer, primary_key=True, index=True)#col names all of em this is the primary
    microtopic=Column(String, index=True)
    difficulty=Column(String)
    attempts=Column(Integer, default=0)
    correct=Column(Integer,default=0)
    user_id=Column(Integer, primary_key=True,index=True)


class AttemptHistory(Base):
    __tablename__="attempt_history"
    id = Column(Integer, primary_key=True)
    microtopic = Column(String, index=True)
    difficulty = Column(String, index=True)
    correct = Column(Integer)
    confidence = Column(Integer)
    user_id=Column(Integer, primary_key=True)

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

topic_stats={}
overconfidence_topics=set()
def get_practice_questions(microtopic):
    filtered_qns=[
        q for q in question_bank if q["microtopic"]=="microtopic"
    ]
    if not filtered_qns:
        return None
    return random.choice(filtered_qns)
teach_mode_progress={}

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
        data={"sub":db_user.email}
    )
    return{
        "access_token":access_token,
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

@app.get("/question")
def question(difficulty:str=Query(None)):#query param after the ?..so it means accept difficulty from url if user sends or keep it empty
    if difficulty:
        filtered_qns=[q for q in question_bank if "difficulty" in q and q["difficulty"]==difficulty]
        if not filtered_qns:
            return {"Sorry, this difficulty doesn't exist"}
        return random.choice(filtered_qns)
    return random.choice(question_bank)
def get_stage_accuracy(microtopic, difficulty):
    stats=teach_mode_progress[microtopic][difficulty]
    attempts=stats["attempts"]
    if attempts==0:
        return 0
    return stats["correct"]/attempts

@app.post("/submit")
def submit_ans(answer: Answer, db:Session=Depends(get_db)): #it must be in the answer class format like id, selectedans, confidence
    question = next((q for q in question_bank if q["id"] == answer.id), None)
    if not question:
        return {"error": "not found"}

    correct = question["answer"] == answer.selected_ans
    overconfidence = answer.confidence >= 4 and not correct
    topic=question["topic"] #topic:math_basic
    difficulty=question["difficulty"]
    topic_stats.setdefault(
        topic,{
            "easy":{"correct":0, "total":0},
            "medium":{"correct":0, "total":0},
            "hard":{"correct":0, "total":0},
        }
    )
    if correct:
        topic_stats[topic][difficulty]["correct"]+=1
    topic_stats[topic][difficulty]["total"]+=1
    correct_ans=topic_stats[topic][difficulty]["correct"]
    total_ans=topic_stats[topic][difficulty]["total"]
    accuracy=(correct_ans/total_ans)*100
    if overconfidence:
        overconfidence_topics.add(topic)
    
    microtopic=question["microtopic"]
    difficulty=question["difficulty"]
    if microtopic not in teach_mode_progress:
        teach_mode_progress[microtopic]={
            "easy":{"attempts":0,"correct":0},
            "medium":{"attempts":0,"correct":0},
            "hard":{"attempts":0,"correct":0},
        }
    progress=db.query(Progress).filter(
        Progress.microtopic== microtopic,
        Progress.difficulty==difficulty
    ).first()
    if not progress:
        progress=Progress(
            microtopic=microtopic,
            difficulty=difficulty,
            attempts=0,
            correct=0
        )
        db.add(progress)
    progress.attempts+=1
    if correct:
        progress.correct+=1
    db.commit()
    history=AttemptHistory(
        microtopic=microtopic,
        difficulty=difficulty,
        correct=int(correct),
        confidence=answer.confidence
    )
    db.add(history)
    db.commit()

    if answer.confidence>=4 and not correct:
        oc=Overconfidence(microtopic=microtopic)
        db.add(oc)
        db.commit()
        
    if correct:
        teach_mode_progress[microtopic][difficulty]["correct"]+=1
    performance={}
    for level in topic_stats[topic]:
        correct=topic_stats[topic][level]["correct"]
        total=topic_stats[topic][level]["total"]
        accuracy=0
        if total>0:
            accuracy=(correct/total)*100
        performance[level]={
            "correct":correct,
            "total":total,
            "accuracy":accuracy,
        }
    return{
        "correct":correct,
        "confidence": answer.confidence,
        "overconfidence detected": overconfidence,
        "topic_performance":{
            topic:performance
        }
    }
@app.get("/guide/{topic}")
def guide(topic:str):
    if topic not in topic_roadmap:
        return{"No roadmap yet"}
    roadmap=topic_roadmap[topic]
    weak_first=[]
    for microtopic in roadmap:
        if microtopic in teach_mode_progress:
            easy=teach_mode_progress[microtopic]["easy"]
            attempts=easy["attempts"]
            if attempts>0:
                accuracy=easy["correct"]/attempts
                if accuracy<0.7:
                    weak_first.append(microtopic)
    remaining=[m for m in roadmap if m not in weak_first]
    reordered=weak_first+remaining
    return{
        "topic":topic,
        "adaptive_roadmap": reordered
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
def teach(microtopic:str, difficulty:str=Query("easy")):
    if microtopic not in microtopic_lessons:
        return {"error, the microtopic doesn't exist yet"}
    if microtopic not in teach_mode_progress:
        teach_mode_progress[microtopic]={
            "easy":{"attempts":0, "correct":0},
            "medium":{"attempts":0, "correct":0},
            "hard":{"attempts":0, "correct":0},
        }

    practice_qn=[
        q for q in question_bank
        if q["microtopic"]==microtopic
        if q["difficulty"]==difficulty
    ]
    practice_qn=random.sample(practice_qn, min(2, len(practice_qn)))
    
    accuracy=get_stage_accuracy(microtopic, difficulty)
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

def get_microtopic_accuracy(microtopic, difficulty):
    if microtopic not in teach_mode_progress:
        return None
    stats=teach_mode_progress[microtopic][difficulty]
    attempts=stats["attempts"]
    if attempts==0:
        return None
    return stats["correct"]/attempts



@app.get("/recommend_next_step/{topic}")
def recommend_next_step(topic:str):
    microtopics=topic_roadmap.get(topic, [])
    microtopic_signal_found=False
    for microtopic in microtopics:
        easy_acc=get_microtopic_accuracy(microtopic, "easy")
        if easy_acc is not None and easy_acc<0.7:
            return{
                "recommendation": "Teach Mode",
                "reason": f"Weak foundation detected in {microtopic}"
            }
    for microtopic in microtopics:
        medium_acc=get_microtopic_accuracy(microtopic,"medium")
        if medium_acc is not None and medium_acc<0.7:
            return{
                "recommendation": "Practice Medium questions",
                "reason": f"Application skills weak in {microtopic}"
            }   
    for microtopic in microtopics:
        hard_acc=get_microtopic_accuracy(microtopic,"hard")
        if hard_acc is not None and hard_acc<0.7:
            return{
                "recommendation": "Practice hard questions",
                "reason":f"Advanced reasoning weak in {microtopic}"
            }
    if microtopic_signal_found:
        return {
            "recommendation": "Interview Mode",
            "reason": "Strong performance across all microtopics"
        }

    
    if topic not in topic_stats:
        return{"User hasn't attempted this topic yet"}
    stats=topic_stats[topic]
    

    #helper func
    def get_accuracy(level):
        correct=stats[level]["correct"]
        total=stats[level]["total"]
        if total==0:
            return None
        return (correct/total)*100
    easy_acc=get_accuracy("easy")
    medium_acc=get_accuracy("medium")
    hard_acc=get_accuracy("hard")

    if easy_acc is None or easy_acc<50:
        return{
            "recommendation": "Guide Mode",
            "reason": "Foundational understanding needs to be done"
        }
    if medium_acc is None or medium_acc<50:
        return{
            "recommendation": "Teach Mode",
            "reason": "Concept understanding present but application weak"

        }
    if hard_acc is None or hard_acc<60:
        return{
            "recommendation": "Practice harder questions",
            "reason": "Advanced reasoning needs strengthening"
        }
    return{
        "recommendation": "Interview Mode",
        "reason": "Strong performance across all difficulty levels"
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
    targeted_cards={}
    for microtopic in teach_mode_progress:
        for level in ["easy","medium","hard"]:
            stats=teach_mode_progress[microtopic][level]
            attempts=stats["attempts"]
            if attempts==0:
                continue
            accuracy=stats["correct"]/attempts
            if accuracy<0.7:
                if microtopic in flashcard_bank:
                        targeted_cards[microtopic]={
                            "level":level,
                            "cards":flashcard_bank[microtopic]
                        }
    for topic in overconfidence_topics:
        if topic in flashcard_bank:
            targeted_cards[topic]={
                "level":"misconception",
                "cards":flashcard_bank[topic]
            }
        if not targeted_cards:
            return{
                "status": "No flashcards needed",
                "reason":"Learner performs well across tracked microtopic"
            }
    return targeted_cards

@app.get("/progress")
def progress(db:Session=Depends(get_db)):
    records=db.query(Progress).all()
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
    overconfidence_records=db.query(Overconfidence).all()
    overconfidence_topics=[
        r.microtopic for r in overconfidence_records
    ]
    return{
        "topic_progress": topic_progress,
        "microtopic_progress": microtopic_progress,
        "weak_microtopics": weak_microtopics,
        "overconfidence_topics":overconfidence_topics
    }
@app.get("/diagnose")
def diagnose(topic:str):
    if topic not in topic_roadmap:
        return{
            "topic not found"
        }
    microtopics=topic_roadmap[topic]
    weak_microtopics=[]
    for microtopic in microtopics:
        if microtopic not in teach_mode_progress:
            continue
        easy=teach_mode_progress[microtopic]["easy"]
        attempts=easy["attempts"]
        if attempts==0:
            continue
        accuracy=easy["correct"]/attempts
        if accuracy<0.7:
            weak_microtopics.append(microtopic)
        #if no weakness detected
    if not weak_microtopics:
        return{
            "status":"No diagnostic needed",
            "message":"Learner ready for higher level practice"
        }
    diagnostic_questions=[]
    for microtopic in weak_microtopics:
        questions=[
            q for q in question_bank 
            if q["microtopic"]==microtopic
            and q["difficulty"]=="medium"
        ]
        diagnostic_questions.extend(questions[:2])
    if topic in overconfidence_topics:
        return{
            "topic":topic,
            "diagnosis":"Misconception risk detected",
            "action":"Review concept carefully"
        }
    return{
        "topic":topic,
        "diagnostic_microtopics":weak_microtopics,
        "questions":diagnostic_questions
    }


