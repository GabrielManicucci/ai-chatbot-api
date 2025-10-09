import { Message } from "../../../../generated/prisma";
import { prisma } from "../../../lib/prisma";
import { IMessageRepository } from "./message-inteface-repository";

export class MessageRepository implements IMessageRepository {
  async create(id: string, role: string, content: string): Promise<Message> {
    const message = await prisma.message.create({
      data: {
        role,
        content,
        conversationId: id,
      },
    });

    return message;
  }

  async findById(id: string): Promise<Message | null> {
    const message = await prisma.message.findFirstOrThrow({ where: { id } });

    return message;
  }

  async findAllByConversationId(id: string): Promise<Message[]> {
    const messageHistory = await prisma.message.findMany({
      where: { conversationId: id },
      orderBy: { createdAt: "asc" },
    });

    return messageHistory;
  }
}
