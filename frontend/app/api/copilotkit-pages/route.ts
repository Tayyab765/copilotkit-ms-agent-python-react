// CHANGED: harness-only runtime for the guide pages' agent names (no doc step registers them). Same shape as the
// quickstart route without the Intelligence options (the quickstart's own callout: "Drop the intelligence and
// identifyUser options and the runtime falls back to SSE mode with an in-memory runner"). Every name points at an
// MS Agent Framework agent on 8262-8264 (frontend/harness/agents-{a,b,c}.ts).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import type { NextRequest } from "next/server";
import { harnessAgents as ga } from "../../../harness/agents-a";
import { harnessAgents as gb } from "../../../harness/agents-b";
import { harnessAgents as gc } from "../../../harness/agents-c";

const runtime = new CopilotRuntime({
  agents: { ...ga, ...gb, ...gc },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-pages",
  mode: "single-route",
});

export const POST = (req: NextRequest) => handler(req);
