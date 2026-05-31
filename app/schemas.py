from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    name:str
    email:str
    password:str
    

class UserResponse(BaseModel):
    name:str
    id: int
    email: str
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token:str
    refresh_token:str
    token_type:str

class TokenRefresh(BaseModel):
    refresh_token:str

class RefreshTokenRequest(BaseModel):
    refresh_token: str

class ProgressResponse(BaseModel):
    topic_progress:dict
    microtopic_progress:dict
    weak_microtopics:list[str]
    overconfidence_topics:list[str]

class Answer(BaseModel):
    id: int
    selected_ans: int
    confidence: int



