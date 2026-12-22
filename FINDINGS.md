# Findings: CopilotKit docs, Microsoft Agent Framework (Python) + React

Open doc defects for https://docs.copilotkit.ai/ms-agent-python (React pages). Statuses and reasons come from the team testing doc (`team-testing-doc.docx`, section "Microsoft-agent-framework (Python)", React); the harness builds every page verbatim.

Stack: `@copilotkit/react-core` / `@copilotkit/react-ui` / `@copilotkit/runtime` 1.90.x (npm latest in CI), `@ag-ui/client` 1.0.5 as the doc pins it (since 2026-12-17), Next.js 16.4.5, React 19.3.0 · `agent-framework-ag-ui` 1.8.1, `agent-framework-core` 1.26.0, `agent-framework-openai` 1.18.2, FastAPI 0.162.7 · Node 26, npm 11, Python 3.13 (CI) · Microsoft Windows 11 · docs snapshot 2026-12-07. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Reasoning](https://docs.copilotkit.ai/ms-agent-python/generative-ui/reasoning)

**#1** Marked failing in the team testing doc ("Issue"); no further detail recorded.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/ms-agent-python/generative-ui/a2ui/dynamic-schema)

**#2** The dashboard never renders: every surface crashes in the renderer, and the documented agent setup never injects `generate_a2ui`.

*Zod version (the crash)*
- **Doc:** `definitions.ts` has `import { z } from "zod";`. The page gives no frontend install command and no Zod version; a plain install gives Zod 4 (4.6.7).
- **Error (every run that drew a surface with the published agent setup, "Show me my sales dashboard for this quarter"):** `A2UI render error: Cannot read properties of undefined (reading 'map')`, thrown in `PayloadValidator.validateComponent` (`@a2ui/web_core` 0.15.0). It reads `result.error.errors`, which Zod 4 removed; `@copilotkit/a2ui-renderer` 1.93.1 depends on `zod` `^3.25.75`.
- **Confirmed by harness:** with `import { z } from "zod/v3";` (test only, reverted) the crash is gone, but only empty titled cards render, after two "Couldn't generate the UI" errors.

*Agent setup (`agent-framework-ag-ui` 1.9.0)*
- **Doc:** "The `agent-framework-ag-ui` adapter injects and runs `generate_a2ui` itself when the runtime forwards `injectA2UITool: true`", with `agent = AgentFrameworkAgent(agent=base_agent)` and an `a2ui_config` of `recovery` and `default_catalog_id`.
- **Result:** `generate_a2ui` is never injected. The model calls the middleware's `render_a2ui` instead and guesses the props (`Card` with `children` and no `title`; the page's `Card` needs `title` and takes `child`). Three things are missing from the page:
  - The adapter injects only when `a2ui_config` also has `"inject_a2ui_tool": True` ("required backend opt-in" in its docstring).
  - `add_agent_framework_fastapi_endpoint` ignores `a2ui_config` when the agent is already an `AgentFrameworkAgent`, as the page's is.
  - `chat_client` is never built. With the quickstart's `OpenAIChatClient` the injected sub-agent fails: `A2UI render_a2ui arguments did not parse as a JSON object`. Only a docstring in the Code tab says it must be an `OpenAIChatCompletionClient`, and that client returns a 400 with `gpt-6-luna` unless `reasoning_effort` is `none`.
- **Confirmed by harness:** with all of these changed plus `zod/v3` (test only, reverted) the dashboard renders with the page's `Metric`, `StatusBadge`, `InfoRow` and `DataTable`.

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
- **#13** Dynamic Schema A2UI: `./chat`, `_components/badge`, `_components/button` and the `/api/copilotkit-declarative-gen-ui` route are never shown; the endpoint snippet serves an undefined `a2ui_recovery_agent`; the `page.tsx` snippet is cut off before its closing `);` and `}`; the Code tab's agent imports `_shared.a2ui_sales` (never shown), and its `page.tsx` comment says `injectA2UITool: false` while its agent relies on `true`; the "A2UI agent tool" block is LangGraph (`ag_ui_langgraph`).
