from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.schemas import UserCreate, UserResponse, Token, RefreshTokenRequest

from jose import jwt, JWTError
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv
from fastapi.security import OAuth2PasswordRequestForm
from app.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    get_current_user,
    SECRET_KEY,
    ALGORITHM
)

load_dotenv()
router=APIRouter()

@router.post("/signup", response_model=UserResponse)
def signup(user:UserCreate, db:Session=Depends(get_db)):
    existing_user=db.query(User).filter(
        User.email==user.email
    ).first()
    if existing_user:
        
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user=User(
        name=user.name,
        email=user.email,
        hashed_password=hash_password(user.password)
        
        )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.post("/login", response_model=Token)
def login(form_data:OAuth2PasswordRequestForm=Depends(), db:Session=Depends(get_db)):
    db_user=db.query(User).filter(
        User.email==form_data.username
    ).first()
    if not db_user:
        raise HTTPException(
        status_code=401,
        detail="Invalid credentials"
    )
    if not verify_password(
        form_data.password,
        db_user.hashed_password
    ):
        raise HTTPException(
        status_code=401,
        detail="Invalid credentials"
    )
    access_token=create_access_token(
        data={"sub":db_user.email,"type": "access"}
    )
    refresh_token=create_refresh_token(
        data={"sub":db_user.email,"type":"refresh" }
    )
    return{
        "access_token":access_token,
        "refresh_token":refresh_token,
        "token_type":"bearer"
    }

@router.post("/refresh", response_model=Token) #refresh endpoint called, new token issued, session continues silently
def refresh_access_token(
    request:RefreshTokenRequest,
    db:Session=Depends(get_db)
):
    credential_exception=HTTPException(
        status_code=401,
        detail="Invalid refresh token"
    )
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
        "refresh_token":request.refresh_token,
        "token_type":"bearer"
    }

@router.get("/me")
def read_users(current_user:User=Depends(get_current_user)):
    return current_user.email