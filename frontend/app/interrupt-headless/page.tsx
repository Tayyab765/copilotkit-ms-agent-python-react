"use client";
// Doc: human-in-the-loop/headless (ms-agent-python), block titled src/app/demos/interrupt-headless/page.tsx:
// the useFrontendTool call between "--- Doc" and "--- end doc" is verbatim. The page shows only that call.
// ADDED: everything around it (the page says the handler "exposes its pending payload via React state, so a
// separate app surface can render the picker outside the chat"): pending state, the resolver ref, the
// PickerResult type, the app surface with a slot grid, and a chat to start the run.
import React, { useRef, useState } from "react";
import { CopilotKit, CopilotChat, useFrontendTool, useConfigureSuggestions } from "@copilotkit/react-core/v2";
import { z } from "zod";
import { generateFallbackSlots } from "../_shared/interrupt-fallback-slots";

type PickerResult = { chosen_label: string } | { cancelled: true }; // ADDED
type Pending = { topic: string; attendee?: string }; // ADDED

export default function InterruptHeadlessDemo() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-pages" /* CHANGED: harness runtime for the page agents (doc "/api/copilotkit"; see app/api/copilotkit-pages) */ agent="interrupt-headless">
      <Layout />
    </CopilotKit>
  );
}

function Layout() {
  const [pending, setPending] = useState<Pending | null>(null); // ADDED
  const resolverRef = useRef<((r: PickerResult) => void) | null>(null); // ADDED
  useConfigureSuggestions({ // ADDED
    suggestions: [{ title: "Book a call with sales", message: "Book an intro call with the sales team to discuss pricing." }],
    available: "always",
  });

  // --- Doc
  useFrontendTool({
    name: "schedule_meeting",
    description:
      "Ask the user to pick a time slot for a meeting via a picker popup " +
      "that appears outside the chat. Blocks until the user chooses a " +
      "slot or cancels.",
    parameters: z.object({
      topic: z
        .string()
        .describe("Short human-readable description of the meeting."),
      attendee: z
        .string()
        .optional()
        .describe("Who the meeting is with (optional)."),
    }),
    // Async handler: sets the pending payload so the popup renders, then
    // returns a Promise that only resolves once the user interacts with the
    // popup. This is the MS Agent shim for the LangGraph headless interrupt
    // `resume` flow.
    handler: async ({
      topic,
      attendee,
    }: {
      topic: string;
      attendee?: string;
    }): Promise<string> => {
      setPending({ topic, attendee });
      const result = await new Promise<PickerResult>((resolve) => {
        resolverRef.current = resolve;
      });
      setPending(null);
      if ("cancelled" in result && result.cancelled) {
        return "User cancelled. Meeting NOT scheduled.";
      }
      if ("chosen_label" in result) {
        return `Meeting scheduled for ${result.chosen_label}.`;
      }
      return "User did not pick a time. Meeting NOT scheduled.";
    },
    // Render nothing inside the chat — the UI lives in the app surface.
    render: () => null,
  });
  // --- end doc

  const answer = (r: PickerResult) => { resolverRef.current?.(r); resolverRef.current = null; }; // ADDED
  return ( // ADDED: app surface (left) + chat (right)
    <div className="grid h-screen grid-cols-[1fr_420px]">
      <div className="flex items-center justify-center p-8">
        {pending ? (
          <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-lg" data-testid="headless-picker">
            <h2 className="text-lg font-semibold">Pick a time: {pending.topic}</h2>
            {pending.attendee && <p className="text-sm text-gray-500">With {pending.attendee}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {generateFallbackSlots().map((s) => (
                <button key={s.label} className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50" onClick={() => answer({ chosen_label: s.label })}>
                  {s.label}
                </button>
              ))}
            </div>
            <button className="mt-4 text-sm text-gray-500 underline" onClick={() => answer({ cancelled: true })}>Cancel</button>
          </div>
        ) : (
          <p className="text-sm text-gray-400">No pending request. Ask the agent to book a call.</p>
        )}
      </div>
      <div className="border-l">
        <CopilotChat agentId="interrupt-headless" className="h-full" />
      </div>
    </div>
  );
}
