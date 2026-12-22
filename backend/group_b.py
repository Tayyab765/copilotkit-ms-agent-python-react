# ADDED: group B (generative UI) page agents on port 8263. No page shows how its agent is served;
# each is mounted at the path its frontend route calls, the way the quickstart serves its agent.
from fastapi import FastAPI

from harness import attr, mount
from main import chat_client

app = FastAPI()  # ADDED


def _standin(name: str, prompt_attr: str, **options):
    def build():
        import b_standins
        return b_standins.standin(name, getattr(b_standins, prompt_attr), **options)
    return build


# generative-ui/tool-based: the page's chart_agent.py (same blocks as frontend-tools)
mount(app, "/tool-based", attr("a_frontend_tools", "agent"), "group_b")
mount(app, "/tool-rendering", lambda: __import__("b_tool_rendering").create_tool_rendering_agent(chat_client), "group_b")
mount(app, "/json-render", _standin("json_render_agent", "JSON_RENDER_PROMPT"), "group_b")
mount(app, "/hashbrown", _standin("hashbrown_agent", "HASHBROWN_PROMPT"), "group_b")
mount(app, "/open-gen-ui", _standin("open_gen_ui_agent", "OPEN_GEN_UI_PROMPT", allow_multiple_tool_calls=False), "group_b")
mount(app, "/open-gen-ui-advanced", _standin("open_gen_ui_advanced_agent", "OPEN_GEN_UI_ADVANCED_PROMPT", allow_multiple_tool_calls=False), "group_b")
mount(app, "/mcp-apps", _standin("mcp_apps_agent", "MCP_APPS_PROMPT"), "group_b")
# Code-tab routes (`${AGENT_URL}/<path>`)
mount(app, "/declarative_json_render", _standin("byoc_json_render", "BYOC_JSON_RENDER_PROMPT"), "group_b")
mount(app, "/declarative_hashbrown", _standin("hashbrown_dashboard", "BYOC_HASHBROWN_PROMPT"), "group_b")
# A2UI: Dynamic Schema's own agent (a2ui_dynamic.py) for the A2UI pages; Fixed Schema's agent.
# Doc: generative-ui/a2ui/dynamic-schema, "Set recovery and catalog policy on the endpoint" (src/agents/agent_server.py):
# the published `a2ui_config`, verbatim. CHANGED: its `agent=a2ui_recovery_agent, path="/a2ui_recovery"` (an agent the
# page never defines) is the page's own agent at the path the frontend route calls.
A2UI_CONFIG = {
    "recovery": {"maxAttempts": 3},
    "default_catalog_id": "declarative-gen-ui-catalog",
}
mount(app, "/declarative_gen_ui", attr("b_a2ui_dynamic", "agent"), "group_b", a2ui_config=A2UI_CONFIG)
mount(app, "/a2ui_fixed_schema", lambda: __import__("b_a2ui_fixed").create_a2ui_fixed_agent(chat_client), "group_b")
mount(app, "/a2ui-fixed", lambda: __import__("b_a2ui_fixed").create_a2ui_fixed_agent(chat_client), "group_b")
