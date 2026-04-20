# KnovaQuiz

**KnovaQuiz** is a curriculum-aware adaptive tutoring backend that models learner understanding at the microtopic level and dynamically selects explanations, remediation paths, and difficulty progression using semantic retrieval and confidence-aware mastery scoring.

Unlike traditional quiz engines that generate random questions from content, KnovaQuiz builds a persistent learner model and routes instruction based on conceptual readiness.

---

# Core Learning Loop

KnovaQuiz operates using the following adaptive pipeline:

question attempt
→ confidence capture
→ misconception detection
→ mastery update
→ learning state computation
→ semantic explanation selection
→ pattern-level diagnosis
→ next-step recommendation

Instead of asking:

What question should I show next?

KnovaQuiz asks:

What does this learner need next?

---

# Features Implemented

## Authentication System

Secure user authentication includes:

* Argon2 password hashing
* JWT access tokens
* refresh-token flow
* token-type validation
* environment-based secret management

Endpoints:

/signup
/login
/refresh
/me

---

# Learner Modeling Engine

Tracks:

* attempts
* correctness
* confidence signals
* difficulty progression
* misconception risk
* microtopic mastery
* topic-level readiness

Tables:

Progress
AttemptHistory
Overconfidence

Endpoints:

/progress
/weak_topics
/mastery/{microtopic}
/topic_mastery/{topic}
/learning_state/{microtopic}

---

# Confidence-Aware Mastery Scoring

KnovaQuiz computes mastery using:

correctness
difficulty weighting
confidence signals
misconception penalties

Example signal logic:

correct + high confidence → strong mastery
correct + low confidence → weak mastery
wrong + high confidence → misconception signal
wrong + low confidence → learning phase

This produces a calibrated mastery score between:

0 → 1

---

# Logistic Regression Mastery Predictor

Rule-based thresholds have been extended using a machine learning layer:

predict_mastery(user_state)

Model features:

easy accuracy
medium accuracy
hard accuracy
attempt count
misconception ratio

This approximates knowledge-tracing style learner modeling.

Endpoint:

/train_mastery_model

---

# Semantic Explanation Selection Engine

Each lesson is structured into:

definition
intuition
example
practice

Each section is embedded using SentenceTransformers and selected dynamically based on learner stage and misconception risk.

Endpoint:

/semantic_explanation/{microtopic}

---

# Pattern-Level Misconception Detection

KnovaQuiz detects clusters of related conceptual weaknesses.

Example:

addition + multiplication weak
→ arithmetic_composition pattern detected

Instead of reteaching individual topics, the system repairs reasoning structures.

Endpoint:

/weak_pattern_analysis/{topic}

---

# Pattern-Aware Semantic Lesson Retrieval

Detected concept clusters automatically retrieve the most relevant explanation chunk using embedding similarity.

Example:

pattern detected
→ semantic lesson retrieved
→ explanation delivered automatically

Endpoint:

/next_action/{topic}

---

# Semantic Reinforcement Engine

Weak topics trigger either:

prerequisite repair routing
or
semantic neighbor reinforcement

using embedding-based similarity search across microtopics.

Endpoint:

/semantic_reinforcements/{topic}

---

# Adaptive Sequencing Engine

Routing priority:

pattern misconception repair
→ microtopic misconception repair
→ difficulty progression
→ interview-mode readiness

This produces curriculum-aware instruction selection.

Endpoint:

/next_action/{topic}

---

# Interview Mode Unlocking

Interview Mode activates only when:

easy accuracy strong
medium accuracy sufficient
hard attempts completed
misconception risk low

System then returns hardest questions across mastered microtopics.

Endpoint:

/next_action/{topic}

---

# Semantic Search Engine

Supports curriculum-aware lesson lookup using embedding similarity.

Example:

/semantic_search?query=why activation functions nonlinear

Returns:

closest matching microtopic
best explanation section
semantic similarity score

Endpoint:

/semantic_search

---

# Concept Graph Layer

KnovaQuiz includes a prerequisite dependency graph:

Example:

addition → prerequisite for multiplication
multiplication → prerequisite for division

Used for targeted remediation routing.

---

# Pattern Ontology Layer

Concept clusters modeled explicitly:

arithmetic_composition
inverse_operations

Used for structural misconception repair instead of isolated topic repetition.

---

# Architecture Stack

Backend:

FastAPI
SQLAlchemy
SQLite (development)
SentenceTransformers
scikit-learn
NumPy
Pandas

Authentication:

JWT
Argon2

Machine Learning:

Logistic Regression mastery predictor
semantic embedding retrieval

---

# Adaptive Intelligence Pipeline Summary

KnovaQuiz currently supports:

confidence-aware mastery scoring
semantic explanation routing
pattern-level misconception detection
embedding-based lesson retrieval
semantic reinforcement recommendations
difficulty-aware progression
interview readiness gating

This transforms the system from a quiz generator into an adaptive tutoring engine.

---

# Next Roadmap Milestones

Upcoming upgrades:

PostgreSQL migration
backend modularization
Docker setup
CI/CD pipeline
React frontend dashboard
AWS deployment
domain launch (knovaquiz.com)

Future expansion:

DSA adaptive reasoning track
coding-interview simulator mode
learning trajectory visualization dashboard
