import fastify from "fastify";
import { AllRoutes } from "./modules/routes";

export const app = fastify();

app.register(AllRoutes);
