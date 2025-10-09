import fastify from "fastify";
import { ConversationRoutes } from "./modules/messages/conversation.routes";
import { ZodError } from "zod";

export const app = fastify();

app.register(ConversationRoutes);

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: "Validation Error", issues: error.format() });
  }

  return reply.status(500).send({ error });
});
