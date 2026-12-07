"use client";
// ADDED: the page shows AgentTrigger but not where to mount it, and gives no agent. Provider + a chat (to see
// the messages the button sends) on the quickstart agent (backend/group_a.py /programmatic_control).
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { AgentTrigger } from "./AgentTrigger";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-pages" /* CHANGED: harness runtime for the page agents (doc "/api/copilotkit"; see app/api/copilotkit-pages) */ agent="programmatic_control">
      <div style={{ padding: 12 }}>
        <AgentTrigger agentId="programmatic_control" />
      </div>
      <div style={{ height: "85vh" }}>
        <CopilotChat agentId="programmatic_control" />
      </div>
    </CopilotKit>
  );
}
