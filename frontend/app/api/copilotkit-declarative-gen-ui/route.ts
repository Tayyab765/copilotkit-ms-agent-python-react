// ADDED: the page points its provider at /api/copilotkit-declarative-gen-ui but never shows this route.
// No `a2ui` block, as the page says: "The catalog auto-enables A2UI and injects the `generate_a2ui`
// tool, so the runtime needs no `a2ui` block, unless your agent brings its own A2UI tool".
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
  agents: {
    "declarative-gen-ui": new HttpAgent({
      url: "http://localhost:8263/declarative_gen_ui", // CHANGED: page agents run on 8263 (backend/group_b.py)
    }),
  },
});

export const POST = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-declarative-gen-ui",
  mode: "single-route",
});
