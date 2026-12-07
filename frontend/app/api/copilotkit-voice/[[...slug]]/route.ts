// Doc: https://docs.copilotkit.ai/ms-agent-python/voice (Backend > Next.js API route), verbatim.
// src/app/api/copilotkit-voice/[[...slug]]/route.ts
import type { NextRequest } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";
import { createTranscriptionService } from "@/lib/transcription-service";

// CHANGED: doc line is `const AGENT_URL = process.env.AGENT_URL || "http://localhost:8000";`. The voice
// agent is served by the group A backend here (never 8000).
const AGENT_URL = "http://localhost:8262";

// Point at the tool-free /voice endpoint so aimock returns a direct text
// response instead of a tool call that the agent can't summarize.
//
// No trailing slash on the URL. FastAPI mounts this agent at `/voice`
// exactly (via `add_agent_framework_fastapi_endpoint(path="/voice")` in
// agent_server.py); posting to `/voice/` triggers FastAPI's
// redirect-to-canonical 307, which kills the streaming SSE response and
// surfaces as `fetch failed` / `INCOMPLETE_STREAM` in the runtime.
const voiceDemoAgent = new HttpAgent({ url: `${AGENT_URL}/voice` });

let cachedHandler: ((req: Request) => Promise<Response>) | null = null;
function getHandler(): (req: Request) => Promise<Response> {
  if (cachedHandler) return cachedHandler;

  const runtime = new CopilotRuntime({
    // @ts-ignore -- Published CopilotRuntime agents type wraps Record in
    // MaybePromise<NonEmptyRecord<...>> which rejects plain Records; fixed in
    // source, pending release.
    agents: {
      "voice-demo": voiceDemoAgent,
      default: voiceDemoAgent,
    },
    transcriptionService: createTranscriptionService(),
  });

  cachedHandler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit-voice",
  });
  return cachedHandler;
}

export const POST = (req: NextRequest) => getHandler()(req);
export const GET = (req: NextRequest) => getHandler()(req);
export const PUT = (req: NextRequest) => getHandler()(req);
export const DELETE = (req: NextRequest) => getHandler()(req);
