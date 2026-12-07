# ADDED: group A page agents on port 8262 (chat, look and feel, threads, frontend tools, readables).
# No guide page shows how its agent is served; each is mounted at /<agent-path> the way the
# quickstart serves its agent (add_agent_framework_fastapi_endpoint).
from fastapi import FastAPI

from harness import attr, mount, quickstart_agent
from main import chat_client

app = FastAPI()  # ADDED

# ADDED: pages that show no agent at all get the quickstart agent (one copy per page path).
for _name in [
    "agentic_chat", "prebuilt-sidebar", "prebuilt-popup", "chat-controls",
    "chat-customization-css", "chat-slots", "markdown", "headless-simple", "headless-complete",
    "multimodal-demo", "voice", "threads", "inspector", "programmatic_control", "governed-actions",
]:
    mount(app, f"/{_name}", quickstart_agent, "group_a")

mount(app, "/frontend_tools", attr("a_frontend_tools", "agent"), "group_a")
mount(app, "/reasoning-default", attr("a_reasoning", "reasoning_agent"), "group_a")
mount(app, "/reasoning-custom", attr("a_reasoning", "reasoning_agent"), "group_a")
mount(app, "/agent-app-context", lambda: __import__("a_app_context").create_agent(chat_client), "group_a")
