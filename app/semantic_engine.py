from sentence_transformers import SentenceTransformer
from app.curriculum_graph import microtopic_lessons
import numpy as np

embedding_model = SentenceTransformer("all-MiniLM-L6-v2")


lesson_embeddings = {}

for microtopic, sections in microtopic_lessons.items():

    lesson_embeddings[microtopic] = {}

    for section_name, section_text in sections.items():

        lesson_embeddings[microtopic][section_name] = \
            embedding_model.encode(section_text)