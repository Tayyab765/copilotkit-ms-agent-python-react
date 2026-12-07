# Doc: frontend-tools (ms-agent-python), both blocks titled src/agents/chart_agent.py, verbatim
# between "--- Doc" and "--- end doc". Also used by generative-ui/tool-based (same two blocks).
from main import chat_client  # ADDED: the page passes `chat_client` but never builds it (quickstart's client)

# --- Doc (block 2)
SYSTEM_PROMPT = """
You are a data visualization assistant.

When the user asks for a chart, call `render_bar_chart` with a concise
title and a `data` array of `{label, value}` items.
"""
# --- end doc

# --- Doc (block 1)
from agent_framework import Agent

agent = Agent(
    # CHANGED: doc passes `chat_client=chat_client`; Agent() takes `client=` (the quickstart's own
    # keyword). As published: TypeError: Agent.__init__() got an unexpected keyword argument 'chat_client'.
    client=chat_client,
    instructions=SYSTEM_PROMPT,
)
# --- end doc
