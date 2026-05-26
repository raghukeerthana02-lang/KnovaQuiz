# KnovaQuiz

**Adaptive learning that understands how you think and guides what you learn next.**

KnovaQuiz is a curriculum-aware learning platform that tracks mastery at the concept level, detects misconceptions using confidence signals, and recommends the next best learning step automatically.

Instead of solving random questions, learners follow an intelligent path tailored to their understanding.

---

## What KnovaQuiz does

KnovaQuiz is built around three learning modes:

### Teach Mode

Strengthen concept-level understanding through structured practice that adapts as your mastery improves.

### Guide Mode

Follow a curated learning path that selects the next concept based on readiness and performance signals.

### Diagnose Mode

Reveal hidden misconceptions using confidence-aware responses so weak spots surface before they slow progress.

---

## Why KnovaQuiz exists

Most learning systems:

* test correctness
* measure scores
* move linearly through content

KnovaQuiz instead tracks:

* concept-level mastery
* confidence signals
* learning readiness
* progression momentum

The goal is simple:

> Learn the right concept at the right time.

---

## Current Features

### Landing Page (Completed)

The landing experience communicates the full product story through:

* Adaptive learning hero section
* Concept flow preview (learning path visualization)
* Mode-based navigation (Teach / Guide / Diagnose)
* Mastery progress trajectory chart
* Stats panel (mastery, streak, concept coverage)
* Responsive layout across laptop and wide screens
* Glass-style UI with ocean gradient identity

This establishes the foundation for the platform’s interface language.

---

## Tech Stack

Frontend:

* React
* TypeScript
* TailwindCSS
* Lucide Icons

Backend (in progress):

* FastAPI
* SQLite
* JWT authentication
* Semantic retrieval pipeline (curriculum-aware)

Architecture focus:

* concept-level mastery tracking
* adaptive progression engine
* curriculum graph modeling

---

## Project Vision

KnovaQuiz is designed as a **concept-aware learning system**, not a question bank.

Core pillars:

* Track mastery at the microtopic level
* Detect misconceptions early
* Recommend the next learning step intelligently
* Visualize learning progress meaningfully
* Support interview-level practice after mastery

---

## Roadmap

### Phase 1 — Landing Experience (Completed)

* Adaptive learning hero
* Concept flow visualization
* Mode-based navigation cards
* Progress trajectory graph
* Stats panel
* Footer and responsive layout

---

### Phase 2 — Authentication Layer

Planned:

* Sign up / login flows
* JWT session handling
* protected routes
* redirect-to-next-step logic after login

User flow target:

Landing page → login → personalized learning path

---

### Phase 3 — Concept Map Interface

A visual curriculum graph where learners:

* see mastered concepts
* see recommended next nodes
* unlock dependent topics
* explore learning dependencies

Think:

interactive learning roadmap

---

### Phase 4 — Practice Engine

Structured question delivery based on:

* mastery level
* confidence signals
* prerequisite completion

Includes:

* adaptive difficulty selection
* mistake pattern detection
* reinforcement loops

---

### Phase 5 — Dashboard

Personal learning analytics including:

* mastery trajectory
* concept coverage
* weak topic clusters
* streak tracking
* confidence vs correctness comparison

---

### Phase 6 — Diagnose Mode Engine

Confidence-aware diagnostics:

Identify when a learner:

* guesses correctly
* misunderstands confidently
* hesitates correctly

Then respond with targeted remediation.

---

### Phase 7 — Interview Mode

Unlocked after strong mastery:

Delivers:

* deeper reasoning questions
* applied concept challenges
* structured interview-style prompts

Goal:

transition from learning → readiness

---

## Long-Term Vision

KnovaQuiz aims to become:

a curriculum-aware adaptive learning assistant that behaves more like a mentor than a quiz platform.

---

## Status

Active development

Landing experience complete
Adaptive learning engine integration in progress

---

## Author

Keerthana Raghuraman
Built with curiosity, persistence and defiance.
