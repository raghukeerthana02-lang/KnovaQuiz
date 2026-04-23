from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.security import get_current_user
from app.models import User
from app.curriculum_graph import concept_prerequisites
from app.semantic_engine import find_related_microtopics
from app.curriculum_graph import topic_roadmap
from app.routers.progress import learning_state


router = APIRouter()

def get_prerequisite_recommendations(microtopic):
    return concept_prerequisites.get(
        microtopic,[]
    )

@router.get("/semantic_reinforcements/{topic}")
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
