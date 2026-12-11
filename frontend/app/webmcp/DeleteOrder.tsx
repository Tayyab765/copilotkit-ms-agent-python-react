// Doc: webmcp (ms-agent-python), "Expose every tool", the webmcp: false block (useFrontendTool call, verbatim below).
// ADDED: the page shows only the useFrontendTool call; wrapped in a component with its imports.
// ADDED: the page never defines deleteOrder; stand-in.
async function deleteOrder(_orderId: string): Promise<void> {} // ADDED

import { useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";

export function DeleteOrder() {
  useFrontendTool({
    name: "deleteOrder",
    description: "Delete one of the signed-in user's orders",
    parameters: z.object({ orderId: z.string() }),
    handler: async ({ orderId }) => deleteOrder(orderId),
    webmcp: false, // [!code highlight]
  });

  return null;
}
