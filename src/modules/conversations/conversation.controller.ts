import { Prisma } from "../../../generated/prisma";
import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

import { CreateConversationFactory, GetConversationFactory } from "./factories";

export async function CreateConversation(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const createConversationUseCase = CreateConversationFactory();
    const conversation = await createConversationUseCase.execute();

    reply.status(200).send(conversation);
  } catch (error) {
    reply.status(500).send(error);
  }
}

export async function GetConversation(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const paramsSchema = z.object({
    id: z.string(),
  });

  const { id } = paramsSchema.parse(request.params);

  try {
    const getConversationUseCase = GetConversationFactory();
    const conversation = await getConversationUseCase.execute({
      conversationId: id,
    });

    reply.status(200).send(conversation);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      reply.status(404).send({ message: "Conversa não encontrada", error });
    }

    reply.status(500).send(error);
  }
}
