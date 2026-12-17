# Findings: CopilotKit docs, Microsoft Agent Framework (Python) + React

Open doc defects for https://docs.copilotkit.ai/ms-agent-python (React pages). Statuses and reasons come from the team testing doc (`team-testing-doc.docx`, section "Microsoft-agent-framework (Python)", React); the harness builds every page verbatim.

Stack: `@copilotkit/react-core` / `@copilotkit/react-ui` / `@copilotkit/runtime` 1.90.x (npm latest in CI), `@ag-ui/client` 1.0.5 as the doc pins it (since 2026-12-17), Next.js 16.4.5, React 19.3.0 · `agent-framework-ag-ui` 1.8.1, `agent-framework-core` 1.26.0, `agent-framework-openai` 1.18.2, FastAPI 0.162.7 · Node 26, npm 11, Python 3.13 (CI) · Microsoft Windows 11 · docs snapshot 2026-12-07. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Reasoning](https://docs.copilotkit.ai/ms-agent-python/generative-ui/reasoning)

**#1** Marked failing in the team testing doc ("Issue"); no further detail recorded.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/ms-agent-python/generative-ui/a2ui/dynamic-schema)

**#2** Marked failing in the team testing doc; no further detail recorded.

### [Sub-agents](https://docs.copilotkit.ai/ms-agent-python/multi-agent/subagents)

**#3** Marked failing in the team testing doc ("Not Working"); no further detail recorded.

### [Components and surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components)

**#4** ⚠️ Works with fixes (team testing doc): `maplibre-gl` must be installed by hand, a `threadId` has to be passed inside `chat({...})` in `route.ts`, and `route.ts` uses the built-in agent instead of an `HttpAgent` to the Microsoft Agent Framework agent.

### [State and actions](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/state-and-actions)

**#5** ⚠️ Works with fixes (team testing doc): the cart and cart-item implementation is never given, and no `useGenerativeUIFunction` handler is mounted.

## Minor notes

- **#6** Quickstart (Python tab): `add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/")` raises at startup with `agent-framework-ag-ui` 1.8.1 ("AG-UI endpoint authorization must be explicit ... or declare single_user=True"); add `single_user=True`. `maplibre-gl` also has to be installed (team testing doc).
- **#7** Frontend Tools / Components as Tools: `Agent(chat_client=chat_client, ...)` uses a keyword `Agent()` does not take (the quickstart uses `client=`); `chat_client` and the agent server are never shown.
- **#8** Components as Tools: `bar-chart.tsx`, `pie-chart.tsx` and `suggestions.ts` are missing from the page's code (team testing doc).
- **#9** Catalogs: `Product` and `ProductRow` are never defined (team testing doc).
- **#10** Shared State / State Streaming / Tool Call Rendering / Fixed Schema A2UI: `SYSTEM_PROMPT`, the `tools` module, the `display_flight` tool and the agent factory calls are never shown.
- **#11** Next.js logs `require('node:crypto').randomUUID()` "unstable value in a Client Component" from `CopilotKitProvider` on every route.
- **#12** Open, close, and feedback: `<CopilotSidebar defaultOpen={false} />` does not stay closed: the sidebar renders closed, then opens itself about 1 s after load (two probes, `@copilotkit/react-core` 1.93.0). The page's controlled `open` / `onOpenChange` keeps it closed, and the open/close buttons and thumbs feedback work.
