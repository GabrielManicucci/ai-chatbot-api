import { Conversation } from "../../../generated/prisma";
import { FastifyInstance } from "fastify";
import { CreateConversation, GetConversation } from "./conversation.controller";

export async function ConversationRoutes(app: FastifyInstance) {
  app.post("/conversation", CreateConversation);

  app.get("/conversation/:id", GetConversation);
}
