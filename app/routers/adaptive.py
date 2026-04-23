from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.security import get_current_user
from app.learning_engine import get_mastery
from app.routers.progress import learning_state
from app.semantic_engine import find_related_microtopics
from app.curriculum_graph import pattern_to_microtopics
from app.routers.semantic import get_semantic_explanation_payload
from app.routers.practice import get_practice_payload
import random
from app.models import Progress
from app.routers.interview import qualifies_for_interview_mode, get_interview_questions


from app.curriculum_graph import (
    microtopic_lessons,
    topic_roadmap,
    concept_patterns,
    concept_prerequisites,
    question_bank
)
from app.semantic_engine import (
    lesson_embeddings, 
    cosine_similarity,
    pattern_embeddings
)

router=APIRouter()

def detect_pattern_from_weak_topic(weak_microtopics):
    detected_patterns=[]
    for pattern, members in concept_patterns.items():
        overlap=set(weak_microtopics).intersection(members)
        if len(overlap)>=2:
            detected_patterns.append(pattern)
    return detected_patterns

@router.get("/weak_pattern_analysis/{topic}")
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
@router.get("/next_action/{topic}")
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
