# VACO AI Evaluator

An AI-powered assignment evaluation platform built exclusively for the **VACO** university subject.

Teachers can configure assignments, reference answers, and marking schemes, review AI-generated evaluations, and publish final results. Students can submit their answers, view awarded marks, and inspect question-wise feedback explaining why marks were awarded or deducted.

> **Project Status:** Phase 0 — Initial Project Setup & Architecture Foundation.

---

## Architecture Overview

The repository is organized as a cleanly separated monorepo with independent frontend and backend services:

- **`frontend/`** — React + TypeScript + Vite + Tailwind CSS SPA.
- **`backend/`** — Python + FastAPI + Pydantic + SQLAlchemy REST API, structured into modular `api`, `core`, `db`, `models`, `schemas`, and `services` (`ai/`, `documents/`) packages.

### Why This Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS | Fast HMR, strict static typing for complex rubric/feedback schemas, and clean utility-first UI styling. |
| Backend | Python 3.12+, FastAPI, Pydantic v2 | Native async support, automatic OpenAPI docs, strict request/response & structured LLM output validation. |
| Database | PostgreSQL + SQLAlchemy 2.0 | Relational integrity for assignments, marking schemes, submissions, and editable teacher reviews; `psycopg` (v3) driver. |
| AI Layer | Provider-agnostic `services/ai/` boundary | Decouples evaluation logic from specific LLM SDKs and enforces structured JSON evaluation outputs. |
| Documents | `services/documents/` boundary (future phase) | Isolates PDF parsing and OCR pipelines for scanned/handwritten answer sheets. |

---

## Folder Structure

```text
VACO-AI-Evaluator/
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── pyproject.toml
│   ├── uv.lock
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   └── v1/
│   │   │       ├── __init__.py
│   │   │       └── health.py
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   └── config.py
│   │   ├── db/
│   │   │   ├── __init__.py
│   │   │   └── session.py
│   │   ├── models/
│   │   │   └── __init__.py
│   │   ├── schemas/
│   │   │   └── __init__.py
│   │   └── services/
│   │       ├── __init__.py
│   │       ├── ai/
│   │       │   └── __init__.py
│   │       └── documents/
│   │           └── __init__.py
│   └── tests/
│       └── test_health.py
└── frontend/
    ├── .env.example
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx
        ├── index.css
        ├── main.tsx
        ├── vite-env.d.ts
        ├── api/
        │   └── client.ts
        ├── components/
        ├── lib/
        ├── pages/
        └── types/
```

---

## Prerequisites

- **Node.js** 20+ (tested on v25.9.0) & **npm**
- **Python** 3.12+ (recommended) and **[uv](https://docs.astral.sh/uv/)** (or `pip` / `venv`)
- **PostgreSQL** 15+ (required starting Phase 1 for database persistence)

---

## Local Setup & Running Independently

### 1. Environment Variables

Copy the example environment files before running either service:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Backend (FastAPI)

Using `uv`:

```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Or using standard `venv` + `pip`:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Verify the backend is running:
- Health endpoint: http://localhost:8000/api/v1/health
- Interactive API docs (Swagger): http://localhost:8000/docs

### 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser. The frontend runs independently of the backend and displays live backend connectivity status on the setup page.

---

## Development Scripts

### Backend (`backend/`)
- `uv run uvicorn app.main:app --reload --port 8000` — Start API dev server
- `uv run pytest` — Run backend tests
- `uv run ruff check .` — Lint backend Python code

### Frontend (`frontend/`)
- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check and create production build
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build
