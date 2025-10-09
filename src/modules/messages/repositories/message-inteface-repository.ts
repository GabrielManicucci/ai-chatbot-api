import { Message } from "../../../../generated/prisma";

export interface IMessageRepository {
  findById(id: string): Promise<Message | null>;
  create(id: string, role: string, content: string): Promise<Message>;
  findAllByConversationId(id: string): Promise<Message[]>;
}
