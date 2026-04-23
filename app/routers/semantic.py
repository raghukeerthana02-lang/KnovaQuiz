
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.security import get_current_user
from app.curriculum_graph import microtopic_lessons
from app.semantic_engine import lesson_embeddings, embedding_model, cosine_similarity
from app.learning_engine import get_mastery
from app.routers.progress import learning_state
router=APIRouter()


@router.get("/semantic_explanation/{microtopic}")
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
@router.get("/semantic_search")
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
def stage_to_query(stage):
    mapping={
        "foundation":"basic definition simple explanation",
        "misconception":"intuitive conceptual explanation",
        "intermediate":"worked example explanation",
        "advanced":"practice challenge application"
    }
    return mapping.get(stage,"basic explanation")
@router.get("/adaptive_explanation/{microtopic}")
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
@router.get("/next_explanation/{microtopic}")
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
