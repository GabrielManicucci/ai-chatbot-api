import fastify from "fastify";
import { AllRoutes } from "./modules/routes";
import { ZodError } from "zod";

export const app = fastify();

app.register(AllRoutes);

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: "Validation Error", issues: error.format() });
  }

  return reply.status(500).send({ message: "Internal server error." });
});
