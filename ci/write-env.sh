#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
# Doc (quickstart, Python tab): backend .env holds OPENAI_API_KEY and OPENAI_CHAT_MODEL_ID.
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
printf 'OPENAI_CHAT_MODEL_ID=%s\n' "${OPENAI_CHAT_MODEL_ID:-gpt-6-luna}" >> backend/.env
# Doc (quickstart, runtime route): frontend .env holds CPK_INTELLIGENCE_API_KEY.
: > frontend/.env.local
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local; fi
# The doc's own override: its default MCP URL redirects; the /mcp URL works (minor note, as in the reference harness).
printf 'MCP_SERVER_URL=https://mcp.excalidraw.com/mcp\n' >> frontend/.env.local
# HARNESS: Voice page transcription key (doc: OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
