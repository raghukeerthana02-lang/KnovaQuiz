from sentence_transformers import SentenceTransformer
from app.curriculum_graph import microtopic_lessons
import numpy as np
from app.curriculum_graph import microtopic_descriptions, pattern_to_microtopics



embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
def cosine_similarity(a, b):
    return np.dot(a, b) / (
        np.linalg.norm(a) * np.linalg.norm(b)
    )


lesson_embeddings = {}

for microtopic, sections in microtopic_lessons.items():

    lesson_embeddings[microtopic] = {}

    for section_name, section_text in sections.items():

        lesson_embeddings[microtopic][section_name] = \
            embedding_model.encode(section_text)
        
        
microtopic_embeddings={}
for microtopic, description in microtopic_descriptions.items():
    microtopic_embeddings[microtopic]=embedding_model.encode(description)

pattern_embeddings={}
for pattern in pattern_to_microtopics:
    pattern_embeddings[pattern]=embedding_model.encode(pattern).reshape(1,-1)

def find_related_microtopics(target_microtopic, top_k=2):
    if target_microtopic not in microtopic_embeddings:
        return []
    target_vector=microtopic_embeddings[target_microtopic]
    scores=[]
    for microtopic, vector in microtopic_embeddings.items():
        if microtopic==target_microtopic:
            continue
        score=cosine_similarity(
            target_vector.reshape(1,-1),
            vector.reshape(1,-1)
        )[0][0]
        scores.append((microtopic, score))
    scores.sort(key=lambda x:x[1],reverse=True)
    return [topic for topic, _ in scores[:top_k]]
