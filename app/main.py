from fastapi import FastAPI
from fastapi.security import OAuth2PasswordBearer
from dotenv import load_dotenv

from app.database import Base, engine
from app.security import SECRET_KEY

from app.routers import auth
from app.routers import progress
from app.routers import practice
from app.routers import semantic
from app.routers import recommendation
from app.routers import interview
from fastapi.middleware.cors import CORSMiddleware


load_dotenv()


if not SECRET_KEY:
    raise RuntimeError("Secret key not set in .env file")


Base.metadata.create_all(bind=engine)


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth.router, prefix="/auth",tags=["auth"])
app.include_router(progress.router)
app.include_router(practice.router)
app.include_router(semantic.router)
app.include_router(recommendation.router)
app.include_router(interview.router)


@app.get("/")
def home():
    return {"message": "Welcome to KnovaQuiz!"}