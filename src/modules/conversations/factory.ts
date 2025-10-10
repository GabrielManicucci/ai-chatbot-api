import {
  CreateConversationUseCase,
  GetConversationUseCase,
} from "./conversation.useCases";
import { ConversationRepository } from "./repositories/conversation-repository";

export function CreateConversationFactory() {
  const conversationRepository = new ConversationRepository();
  const createConversationService = new CreateConversationUseCase(
    conversationRepository
  );

  return createConversationService;
}

export function GetConversationFactory() {
  const conversationRepository = new ConversationRepository();
  const getConversationService = new GetConversationUseCase(
    conversationRepository
  );

  return getConversationService;
}
