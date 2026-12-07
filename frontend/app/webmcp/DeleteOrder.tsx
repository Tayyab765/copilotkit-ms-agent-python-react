// Doc: webmcp (ms-agent-python), "Keep one tool private", block titled DeleteOrder.tsx, verbatim below.
// ADDED: the page never defines deleteOrder; stand-in.
async function deleteOrder(_orderId: string): Promise<void> {} // ADDED

import { useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";

export function DeleteOrder() {
  useFrontendTool({
    name: "deleteOrder",
    description: "Delete one of the signed-in user's orders",
    parameters: z.object({ orderId: z.string() }),
    handler: async ({ orderId }) => {
      await deleteOrder(orderId);
      return "Deleted";
    },
    webmcp: false,
  });

  return null;
}
