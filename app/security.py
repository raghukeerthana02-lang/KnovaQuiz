from datetime import datetime, timedelta
from jose import jwt, JWTError
from passlib.context import CryptContext
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from dotenv import load_dotenv
import os
from app.database import get_db
from app.models import User

from app.models import User

load_dotenv()
SECRET_KEY=os.getenv("SECRET_KEY")
ALGORITHM="HS256"
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")
pwd_context=CryptContext(
    schemes=["argon2"],
    deprecated="auto"
)
ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_DAYS= 7

def hash_password(password:str):
    return pwd_context.hash(password[:72])
def verify_password(password, hashed_password):
    return pwd_context.verify(password, hashed_password)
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

def get_current_user(  #reads jwt token, decodes mail inside token, finds user in db, returns user obj
        token:str=Depends(oauth2_scheme),
        db:Session=Depends(get_db)
):
    credential_exception = HTTPException(
    status_code=401,
    detail="Invalid credentials",
    headers={"WWW-Authenticate": "Bearer"}
)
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
