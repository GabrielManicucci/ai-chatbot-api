import fastify from "fastify";
import { ConversationRoutes } from "./modules/conversations/conversation.routes";
import { ZodError } from "zod";
import { MessagesRoutes } from "./modules/messages/message.routes";
import cors from "@fastify/cors";

export const app = fastify();

app.register(cors, {
  origin: "*",
  exposedHeaders: ["x-conversation-id"],
});

app.register(ConversationRoutes);
app.register(MessagesRoutes);

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: "Validation Error", issues: error.format() });
  }

  return reply.status(500).send({ error });
});
