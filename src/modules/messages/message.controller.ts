import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { RegisterMessageFactory } from "./factory";

export async function RegisterMessage(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const paramsSchema = z.object({
    id: z.string(),
  });

  const messageBodySchema = z.object({
    question: z.string().min(1),
    role: z.string(),
  });

  const { id } = paramsSchema.parse(request.params);
  const { question, role } = messageBodySchema.parse(request.body);

  if (!question) {
    reply
      .status(400)
      .send({ error: "Deve se inicar uma conversa a partir de uma pergunta" });
  }

  try {
    const registerConversationService = RegisterMessageFactory();
    const messageHistory = await registerConversationService.execute({
      question,
      role,
      conversationId: id,
    });
    reply.status(200).send(messageHistory);
  } catch (error) {
    console.error(error);
    reply.status(500).send({ error });
  }
}
