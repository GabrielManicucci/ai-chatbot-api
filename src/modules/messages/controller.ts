import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function MessagesController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const messageBodySchema = z.object({
    message: z.string().min(1),
  });

  const body = messageBodySchema.safeParse(request.body);

  if (body.error) {
    reply
      .status(409)
      .send({ message: "Validation Error", issues: body.error.format() });
  }

  reply.send({ message: body.data?.message });
}
