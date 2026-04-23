# KnovaQuiz — Backend Completion Snapshot (Frontend Kickoff State)

## Project Status

KnovaQuiz backend is now **fully modularized, ML-enhanced, semantic-aware, and production-structured**.

This snapshot represents the transition point from **backend system architecture → frontend implementation phase**.

All adaptive learning logic is implemented and working.

---

# Backend Architecture Overview

```
app/
 ├── main.py
 ├── database.py
 ├── security.py
 ├── models.py
 ├── schemas.py
 │
 ├── curriculum_graph.py
 ├── semantic_engine.py
 ├── learning_engine.py
 ├── practice_engine.py
 │
 └── routers/
      ├── auth.py
      ├── progress.py
      ├── practice.py
      ├── semantic.py
      ├── recommendation.py
      └── interview.py
```

This mirrors real adaptive learning platform backend structure.

---

# Authentication System

Implemented using:

* Argon2 password hashing
* JWT access tokens
* JWT refresh tokens
* OAuth2PasswordBearer
* environment-based secret storage

Endpoints:

```
POST /signup
POST /login
POST /refresh
GET  /me
```

Secrets stored securely inside `.env`.

---

# Database Layer

Database engine:

```
PostgreSQL
SQLAlchemy ORM
```

Tables:

```
User
Progress
AttemptHistory
Overconfidence
RefreshToken
```

Schema supports adaptive learning analytics pipeline.

---

# Adaptive Learning Engine

Learning pipeline:

```
submit answer
→ update progress
→ update confidence signal
→ compute mastery score
→ logistic regression prediction
→ learning_state()
→ next_action_router()
→ explanation selector
→ recommendation engine
→ interview mode unlock logic
```

Equivalent to lightweight **knowledge tracing system**.

---

# ML Components Implemented

## Confidence-Weighted Mastery Scoring

Encodes learning signal quality:

```
correct + high confidence → strong mastery
correct + low confidence → weak mastery
wrong + high confidence → misconception
wrong + low confidence → learning phase
```

Implemented in:

```
compute_mastery_score()
```

---

## Logistic Regression Mastery Predictor

Predicts:

```
mastery_probability
```

Features:

```
easy accuracy
medium accuracy
hard accuracy
attempt count
misconception ratio
```

Function:

```
predict_mastery_probability()
```

Used by:

```
learning_state()
```

---

## Semantic Lesson Selection Engine

Embedding model:

```
sentence-transformers/all-MiniLM-L6-v2
```

Selects lesson sections dynamically:

```
definition
intuition
example
practice
```

Based on:

```
learning stage
misconception risk
trajectory
```

Endpoints:

```
/semantic_explanation/{microtopic}
/adaptive_explanation/{microtopic}
/next_explanation/{microtopic}
```

---

## Semantic Neighbor Recommendation Engine

Embedding similarity supports:

```
reinforcement suggestions
concept adjacency repair
learning continuity
```

Function:

```
find_related_microtopics()
```

---

## Pattern-Level Misconception Detection

Detects conceptual mistake clusters:

```
arithmetic_composition
inverse_operations
```

Triggers:

```
teach_pattern mode
```

---

## Interview Mode Unlock System

Unlock conditions:

```
easy ≥ 85%
medium ≥ 50%
hard attempted + stable accuracy
```

Endpoint:

```
/interview_mode/{topic}
```

Returns structured hard-level interview questions.

---

# Curriculum Intelligence Layer

Knowledge graph stored in:

```
curriculum_graph.py
```

Contains:

```
question_bank
microtopic_lessons
concept_prerequisites
concept_patterns
pattern_lessons
pattern_to_microtopics
microtopic_descriptions
```

Acts as system ontology.

---

# Semantic Infrastructure

Embedding layers:

```
lesson_embeddings
microtopic_embeddings
pattern_embeddings
```

Used for:

```
lesson retrieval
semantic search
neighbor discovery
pattern explanations
```

---

# Backend Endpoint Summary

## Auth

```
POST /signup
POST /login
POST /refresh
GET  /me
```

## Learning

```
POST /submit
GET  /practice/{microtopic}
GET  /teach/{microtopic}
GET  /progress
```

## Semantic Intelligence

```
GET /semantic_search
GET /semantic_explanation/{microtopic}
GET /adaptive_explanation/{microtopic}
GET /next_explanation/{microtopic}
```

## Recommendation Engine

```
GET /semantic_reinforcements/{topic}
```

## Interview Mode

```
GET /interview_mode/{topic}
```

---

# Frontend Phase Begins Next

Frontend stack:

```
React
TailwindCSS
Axios
Recharts
JWT token handling
Dark / Light theme toggle
```

Pages to implement:

```
Landing page
Login / Signup
Topic selector
Teach mode screen
Practice mode screen
Flashcard modal
Semantic search bar
Progress dashboard
Mastery chart visualization
Interview mode screen
```

---

# UI Design Direction

Theme:

```
Royal blue
Royal green
Ocean gradient aesthetic
Dark mode + Light mode toggle
Minimal SaaS interface
No stock photography
```

Design priorities:

```
clarity
responsiveness
clean typography
adaptive learning focus
```

---

# Deployment Plan (Final Phase)

Production stack:

```
FastAPI
Gunicorn
Nginx reverse proxy
AWS EC2
Route53 domain
Certbot SSL
www.knovaquiz.com
```

No shortcut hosting platforms used.

Goal:

Full infrastructure understanding + production-grade deployment pipeline.

---

# Current Project State Summary

Backend is:

```
modular
semantic-aware
ML-enhanced
adaptive
PostgreSQL-backed
frontend-ready
production-structured
```

Next milestone:

React frontend implementation begins.
