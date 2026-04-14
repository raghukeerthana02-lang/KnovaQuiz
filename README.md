# KnovaQuiz

**KnovaQuiz** is an adaptive learning backend that models learner understanding at the microtopic level and dynamically selects explanations, practice difficulty, and remediation paths based on performance and confidence signals.

Instead of generating random quizzes from documents, KnovaQuiz builds a structured concept graph and tracks how learners interact with it over time.

---

## Core Idea

Traditional quiz generators:

```
content → generate questions
```

KnovaQuiz:

```
learner → diagnose understanding → adapt explanations → adjust difficulty → track mastery
```

This makes KnovaQuiz closer to an **adaptive tutoring engine** than a quiz generator.

---

## Features Implemented So Far

### Authentication

* Argon2 password hashing
* JWT-based authentication
* Access token + refresh token flow
* Token-type validation (access vs refresh)
* Environment-variable secret key configuration

### Learner Modeling

KnovaQuiz tracks:

* attempts
* correctness
* confidence
* difficulty progression
* misconception signals
* microtopic mastery
* topic-level readiness

Endpoints implemented:

```
/signup
/login
/refresh
/me
```

---

### Adaptive Learning Engine

Per-user tracking stored in:

```
Progress table
AttemptHistory table
Overconfidence table
```

Capabilities:

* difficulty-aware mastery scoring
* confidence-aware misconception detection
* weak-topic identification
* adaptive sequencing decisions
* diagnostic routing

Endpoints:

```
/progress
/weak_topics
/mastery/{microtopic}
/learning_state/{microtopic}
/topic_mastery/{topic}
```

---

### Explanation Selection Engine

Lessons are structured as:

```
definition
intuition
example
practice
```

Each section is embedded using SentenceTransformers for semantic retrieval.

Adaptive explanation endpoint:

```
/adaptive_explanation/{microtopic}
```

This selects explanation type automatically based on learner state.

---

### Flashcard and Diagnostic Support

System automatically generates targeted revision material when:

* accuracy drops below threshold
* misconception confidence mismatch detected

Endpoints:

```
/flashcards
/diagnose
```

---

## Architecture Overview

KnovaQuiz follows this learning loop:

```
question attempt
→ confidence capture
→ misconception detection
→ mastery update
→ learning_state computation
→ explanation selection
→ next-step recommendation
```

Instead of static quizzes, the system builds a persistent learner model.

---

## Current Stack

Backend:

```
FastAPI
SQLAlchemy
SQLite (dev)
Argon2
JWT
SentenceTransformers
```

Future stack additions:

```
FAISS (semantic retrieval indexing)
PostgreSQL (deployment)
React frontend
```

---

## Project Roadmap

### Completed

* authentication system
* refresh token flow
* per-user progress persistence
* mastery scoring engine
* misconception detection
* adaptive explanation routing
* topic-level mastery aggregation

### In Progress

* semantic retrieval refinement
* concept-graph curriculum layer

### Planned

* mastery prediction model
* semantic lesson search
* learner dashboard UI
* deployment pipeline

---

## Running Locally

Clone repository:

```
git clone <repo-url>
```

Create environment:

```
python -m venv venv
```

Activate environment:

```
venv\Scripts\activate
```

Install dependencies:

```
pip install -r requirements.txt
```

Run server:

```
uvicorn main:app --reload
```

Open:

```
http://127.0.0.1:8000/docs
```

---

## Long-Term Vision

KnovaQuiz aims to become a curriculum-aware adaptive tutoring engine where:

```
concept graph = curated
content = generated
sequencer = adaptive
assessment = persistent
```

Instead of asking:

```
What question should I show?
```

KnovaQuiz answers:

```
What does this learner need next?
```

---

## Author

Keerthana Raghuraman

Built as part of an adaptive-learning system exploring learner modeling, confidence-aware mastery tracking, and intelligent explanation routing.


