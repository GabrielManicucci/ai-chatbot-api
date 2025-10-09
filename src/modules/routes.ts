import { FastifyInstance } from "fastify";
import { RegisterConversation } from "./messages/conversation.controller";

export async function AllRoutes(app: FastifyInstance) {
  app.post("/message", RegisterConversation);
}
