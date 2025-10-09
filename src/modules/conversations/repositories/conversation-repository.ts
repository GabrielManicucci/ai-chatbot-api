import { Conversation } from "../../../../generated/prisma";
import { prisma } from "../../../lib/prisma";
import { IConversationRepository } from "./conversation-interface";

export class ConversationRepository implements IConversationRepository {
  async create() {
    const conversation = await prisma.conversation.create({ data: {} });

    return conversation;
  }

  async findById(id: string) {
    const allconversation = await prisma.conversation.findUniqueOrThrow({
      where: { id },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    });

    return allconversation;
  }
}
