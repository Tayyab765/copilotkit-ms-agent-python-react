# Doc: generative-ui/a2ui/dynamic-schema (ms-agent-python), block titled src/agents/a2ui_dynamic.py, verbatim.
from main import chat_client  # ADDED: the block uses `chat_client` but never builds it (quickstart's client)

from agent_framework import Agent
from agent_framework_ag_ui import AgentFrameworkAgent

base_agent = Agent(
    client=chat_client,
    name="declarative_gen_ui_agent",
    instructions=(
        "Whenever a response would benefit from a rich visual — a dashboard, "
        "KPI summary, card layout, or chart — call `generate_a2ui` to draw it. "
        "Keep chat replies to one short sentence and let the UI do the talking."
    ),
)

# No A2UI tool here — the adapter auto-injects `generate_a2ui` when
# `injectA2UITool` is on. Binding one yourself would suppress auto-injection.
agent = AgentFrameworkAgent(agent=base_agent)
