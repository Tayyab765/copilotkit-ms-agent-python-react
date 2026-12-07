# ADDED: the Reasoning pages (generative-ui/reasoning, custom-look-and-feel/reasoning-messages)
# show only frontend code and give no agent. Stand-in: the quickstart's agent with reasoning
# summaries switched on (the pages say reasoning-capable models emit reasoning tokens).
from agent_framework import Agent

from main import chat_client

reasoning_agent = Agent(
    name="reasoning_assistant",
    instructions="You are a helpful assistant. Think step by step.",
    client=chat_client,
    default_options={"reasoning": {"effort": "low", "summary": "auto"}},  # ADDED
)
