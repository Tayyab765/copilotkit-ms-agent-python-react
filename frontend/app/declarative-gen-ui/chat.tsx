"use client";

// ADDED: page.tsx imports `./chat`, which the page never shows ("use ... your own chat in place of the
// demo's `Chat` component"). Plain CopilotChat, nothing else.
import { CopilotChat } from "@copilotkit/react-core/v2";

export function Chat() {
  return (
    <CopilotChat agentId="declarative-gen-ui" className="h-full rounded-2xl" />
  );
}
