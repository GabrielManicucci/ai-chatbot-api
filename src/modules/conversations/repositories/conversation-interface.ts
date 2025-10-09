import { Conversation } from "../../../../generated/prisma";
import { conversationWithMessages } from "../types";

export interface IConversationRepository {
  findById(id: string): Promise<conversationWithMessages | null>;
  create(): Promise<Conversation>;
}
