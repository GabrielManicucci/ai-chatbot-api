import { Conversation, Message } from "../../../generated/prisma";

export type conversationWithMessages = {
  id: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
};

export interface CreateConversationResponse {
  conversation: Conversation;
}

export interface GetConversationRequest {
  conversationId: string;
}

export interface GetConversationResponse {
  conversation: conversationWithMessages | null;
}
