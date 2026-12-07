// HARNESS: agent names the guide pages use but no doc step registers. Group file, owned by one builder.
// Group C (8264, backend/group_c.py): each name is the agentId the page's own snippet uses.
import { HttpAgent } from "@ag-ui/client";
export const harnessAgents: Record<string, HttpAgent> = {
  "shared-state-read-write": new HttpAgent({ url: "http://localhost:8264/shared-state" }),
  "shared-state-streaming": new HttpAgent({ url: "http://localhost:8264/shared-state-streaming" }),
  "readonly-state-agent-context": new HttpAgent({ url: "http://localhost:8264/agent-readonly" }),
  "hitl-in-chat": new HttpAgent({ url: "http://localhost:8264/human-in-the-loop" }),
  "gen-ui-interrupt": new HttpAgent({ url: "http://localhost:8264/gen-ui-interrupt" }), // human-in-the-loop/useInterrupt
  "interrupt-headless": new HttpAgent({ url: "http://localhost:8264/interrupt-headless" }), // human-in-the-loop/headless
  subagents: new HttpAgent({ url: "http://localhost:8264/subagents" }),
};
