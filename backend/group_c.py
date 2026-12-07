# ADDED: group C page agents on port 8264 (shared state, HITL, interrupts, sub-agents). No page shows
# how its agent is served; each is mounted at the path its frontend registration calls.
from fastapi import FastAPI

from harness import attr, mount
from main import chat_client

app = FastAPI()  # ADDED

mount(app, "/shared-state", lambda: __import__("c_shared_state").create_shared_state_read_write_agent(chat_client), "group_c")
mount(app, "/shared-state-streaming", lambda: __import__("c_shared_state_streaming").create_shared_state_streaming_agent(chat_client), "group_c")
mount(app, "/agent-readonly", lambda: __import__("c_readonly").create_agent(chat_client), "group_c")
mount(app, "/human-in-the-loop", attr("c_hitl", "agent"), "group_c")
mount(app, "/gen-ui-interrupt", lambda: __import__("c_interrupt").create_interrupt_agent(chat_client), "group_c")
mount(app, "/interrupt-headless", lambda: __import__("c_interrupt").create_interrupt_agent(chat_client), "group_c")
mount(app, "/subagents", lambda: __import__("c_subagents").create_subagents_agent(chat_client), "group_c")
