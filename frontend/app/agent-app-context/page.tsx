"use client";
// ADDED: the Readables page shows YourComponent but not where it is mounted. Mounted with a chat on the
// page's own agent (backend/a_app_context.py, the "main.py (excerpt)" ContextAwareAgent).
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { YourComponent } from "./YourComponent";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-pages" /* CHANGED: harness runtime for the page agents (doc: the quickstart's provider; see app/api/copilotkit-pages) */ agent="agent-app-context">
      <YourComponent />
      <div style={{ height: "100vh" }}>
        <CopilotChat agentId="agent-app-context" />
      </div>
    </CopilotKit>
  );
}
