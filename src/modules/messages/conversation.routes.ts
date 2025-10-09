import { Conversation } from "./../../../generated/prisma/index.d";
import { FastifyInstance } from "fastify";
import {
  GetConversation,
  RegisterConversation,
} from "./conversation.controller";

export async function ConversationRoutes(app: FastifyInstance) {
  app.post("/message", RegisterConversation);

  app.get("/message/:id", GetConversation);
}
