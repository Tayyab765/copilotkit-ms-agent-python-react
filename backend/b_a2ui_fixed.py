from __future__ import annotations  # (doc line 1)
# Doc: generative-ui/a2ui/fixed-schema (ms-agent-python), second block titled src/agents/a2ui_fixed.py,
# verbatim to "--- end doc". a2ui_schemas/flight_schema.json is the page's own block.
# ADDED: a2ui_schemas/booked_schema.json: loaded by the snippet, never shown on the page (kept from the reference harness).

import json
from pathlib import Path
from textwrap import dedent
from typing import Annotated

from agent_framework import Agent, BaseChatClient, tool
from agent_framework_ag_ui import AgentFrameworkAgent
from pydantic import Field

CATALOG_ID = "copilotkit://flight-fixed-catalog"
SURFACE_ID = "flight-fixed-schema"

_SCHEMAS_DIR = Path(__file__).parent / "a2ui_schemas"


def _load_schema(path: Path) -> list[dict]:
    """Thin JSON loader — mirrors `a2ui.load_schema` from the Python SDK."""
    with open(path) as f:
        return json.load(f)


FLIGHT_SCHEMA = _load_schema(_SCHEMAS_DIR / "flight_schema.json")
BOOKED_SCHEMA = _load_schema(_SCHEMAS_DIR / "booked_schema.json")  # noqa: F841 — kept for parity with LangGraph reference


def _build_a2ui_ops(*, origin: str, destination: str, airline: str, price: str) -> dict:
    """Return the `a2ui_operations` payload for the flight card.

    Mirrors `a2ui.render(operations=[create_surface, update_components,
    update_data_model])` from the Python SDK. The A2UI middleware detects this
    container in the tool result and forwards the ops to the frontend renderer.
    """
    ops = [
        {
            "version": "v0.9",
            "createSurface": {
                "surfaceId": SURFACE_ID,
                "catalogId": CATALOG_ID,
            },
        },
        {
            "version": "v0.9",
            "updateComponents": {
                "surfaceId": SURFACE_ID,
                "components": FLIGHT_SCHEMA,
            },
        },
        {
            "version": "v0.9",
            "updateDataModel": {
                "surfaceId": SURFACE_ID,
                "path": "/",
                "value": {
                    "origin": origin,
                    "destination": destination,
                    "airline": airline,
                    "price": price,
                },
            },
        },
    ]
    return {"a2ui_operations": ops}
# --- end doc

# ADDED: the page says "The agent's `display_flight` tool receives data from the primary LLM (origin /
# destination / airline / price)" and returns the operations container, but never shows the tool or
# the agent. Both built from the snippet's own imports and _build_a2ui_ops.
@tool(name="display_flight", description="Show a flight card for the given trip. Use short airport codes (e.g. SFO, JFK) and a price string like $289. The card is rendered as soon as this returns: reply with one short confirmation sentence and stop.")
def display_flight(  # ADDED
    origin: Annotated[str, Field(description="Origin airport code")],
    destination: Annotated[str, Field(description="Destination airport code")],
    airline: Annotated[str, Field(description="Airline name")],
    price: Annotated[str, Field(description="Price string, e.g. $289")],
) -> str:
    return json.dumps(_build_a2ui_ops(origin=origin, destination=destination, airline=airline, price=price))


def create_a2ui_fixed_agent(chat_client: BaseChatClient) -> AgentFrameworkAgent:  # ADDED
    base_agent = Agent(
        client=chat_client,
        name="a2ui_fixed_agent",
        instructions=dedent("""
            You show flight cards. When the user asks about a flight, call `display_flight` once
            with origin, destination, airline and price (invent plausible values if missing).
            Then reply with one short sentence.
        """).strip(),
        tools=[display_flight],
    )
    return AgentFrameworkAgent(agent=base_agent, require_confirmation=False)
