import random
from app.curriculum_graph import question_bank

def get_practice_questions(microtopic):
    filtered_qns=[
        q for q in question_bank if q["microtopic"]==microtopic
    ]
    if not filtered_qns:
        return None
    return random.choice(filtered_qns)
