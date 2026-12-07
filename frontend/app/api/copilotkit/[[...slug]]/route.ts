import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new HttpAgent({ url: "http://localhost:8261/" }), // CHANGED: doc http://localhost:8000/ (QA-RULES §4: never 8000)
    // CHANGED: two other names pages on this runtime use (Threads Drawer / rendering-in-app: "default";
    // Multimodal: "my-agent"), both the quickstart agent. Every other page agent is on app/api/copilotkit-pages:
    // many agents on an Intelligence runtime made chats time out joining its realtime channel (agent-spec harness).
    default: new HttpAgent({ url: "http://localhost:8261/" }),
    "my-agent": new HttpAgent({ url: "http://localhost:8261/" }),
  },
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Demo only: the browser sends no x-user-id header, so all visitors share
  // one "anonymous" history. Before you deploy, return the verified session user.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
