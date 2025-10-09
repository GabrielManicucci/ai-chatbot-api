import { FastifyInstance } from "fastify";
import { RegisterMessage } from "./message.controller";

export async function MessagesRoutes(app: FastifyInstance) {
  app.post("/message/:id", RegisterMessage);
}
