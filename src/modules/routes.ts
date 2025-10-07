import { FastifyInstance } from "fastify";
import { MessagesController } from "./messages/controller";

export async function AllRoutes(app: FastifyInstance) {
  app.post("/message", MessagesController);
}
