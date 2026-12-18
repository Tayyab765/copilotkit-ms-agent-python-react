/**
 * Group C pages (shared state, HITL, WebMCP, sub-agents) of docs.copilotkit.ai/ms-agent-python.
 * Page agents: backend/group_c.py on 8264, registered in frontend/harness/agents-c.ts.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State - read and write', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/c_shared_state.py', startLine: 1, endLine: 60,
    extraTabs: [{ filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 40, endLine: 70 }],
    prompt: 'What is my name and which language do I prefer? Also add a note that I love hiking.',
    waitAfterPromptMs: 20000, // recorder: the text reply lands before set_notes fills the scratch pad, so a shorter wait ends the take mid-run
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app/harness', // harness copy with agent="my_agent" (minor note)
    ideFile: 'frontend/components/Canvas.tsx', startLine: 20, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: 'What is in my Project launch?',
    prompts: ['What is in my Project launch?', 'Mark "Build a prototype" as done.'], // both asked, in order (runRenderingInAppAction)
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'shared-state-streaming',
    ideFile: 'backend/c_shared_state_streaming.py', startLine: 1, endLine: 72,
    extraTabs: [{ filePath: 'frontend/app/shared-state-streaming/page.tsx', startLine: 25, endLine: 43 }],
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadOnly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'backend/c_readonly.py', startLine: 1, endLine: 86,
    extraTabs: [{ filePath: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74 }],
    prompt: 'What is my name, my timezone and my recent activity?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 51, endLine: 74,
    extraTabs: [{ filePath: 'backend/c_hitl.py', startLine: 1, endLine: 17 }],
    prompt: 'Please book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'use-interrupt', name: 'Human in the Loop - Pausing the Agent for Input', videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'gen-ui-interrupt',
    ideFile: 'frontend/app/gen-ui-interrupt/page.tsx', startLine: 1, endLine: 80,
    extraTabs: [{ filePath: 'backend/c_interrupt.py', startLine: 1, endLine: 52 }],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'headless-interrupts', name: 'Human in the Loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'interrupt-headless',
    ideFile: 'frontend/app/interrupt-headless/page.tsx', startLine: 30, endLine: 75,
    extraTabs: [{ filePath: 'backend/c_interrupt.py', startLine: 1, endLine: 52 }],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Actions', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 20, endLine: 60,
    prompt: 'Send an email to bob@example.com saying the invoice is paid. Ask for approval first with approve_governed_action (verdict require_approval).',
  },
  {
    id: 'webmcp', name: 'Browser Agents - WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'subagents', name: 'Multi-Agent - Sub-Agents', videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'backend/c_subagents.py', startLine: 1, endLine: 99,
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'agent-app-context', name: 'Agent Capabilities - Readables', videoName: 'Readables',
    docPath: 'agent-app-context', route: 'agent-app-context',
    ideFile: 'frontend/app/agent-app-context/YourComponent.tsx', startLine: 1, endLine: 23,
    extraTabs: [{ filePath: 'backend/a_app_context.py', startLine: 1, endLine: 88 }],
    prompt: 'Who are my colleagues?',
  },
];
