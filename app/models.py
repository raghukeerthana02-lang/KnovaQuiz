from sqlalchemy import Column, String, Integer, Float, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
from pydantic import BaseModel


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