from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
import os
import os
from dotenv import load_dotenv
load_dotenv()


DATABASE_URL=os.getenv("DATABASE_URL")
engine=create_engine(
    DATABASE_URL
)
SessionLocal=sessionmaker(
    autocommit=False, #Changes won't be automatically committed to the database
    autoflush=False, #Changes won't be automatically flushed to the database before queries
    bind=engine
)
Base=declarative_base() #base class that all your db models will inherit from
def get_db(): #provide db session for routes
    db=SessionLocal()
    try:
        yield db #returns session to route handlers, route uses db to query database
    finally:#even if error occurs, this block runs
        db.close()#closes db connection