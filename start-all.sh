#!/usr/bin/env bash
# HARNESS: starts MSAgentPython-React on its harness ports (QA-RULES §4: never 3000/8000).
#   8261 quickstart agent (backend/main.py; doc: `uv run main.py`, port 8000 hardcoded in main.py -> uvicorn --port)
#   8262-8264 page agents (see the PAGE AGENTS block below)
#   3260 Next.js frontend; Copilot Runtime at /api/copilotkit
# backend/main.py loads backend/.env itself (load_dotenv), as the doc's quickstart does.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run uvicorn main:app --host 0.0.0.0 --port 8261 > ../logs/backend-8261.log 2>&1) &
# ── PAGE AGENTS: one line per page backend (ports 8262-8269)
(cd backend && uv run uvicorn group_a:app --host 0.0.0.0 --port 8262 > ../logs/backend-8262.log 2>&1) &  # chat, look and feel, threads, frontend tools, readables
(cd backend && uv run uvicorn group_b:app --host 0.0.0.0 --port 8263 > ../logs/backend-8263.log 2>&1) &  # generative UI
(cd backend && uv run uvicorn group_c:app --host 0.0.0.0 --port 8264 > ../logs/backend-8264.log 2>&1) &  # shared state, HITL, interrupts, sub-agents
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3260.log 2>&1) &
wait
