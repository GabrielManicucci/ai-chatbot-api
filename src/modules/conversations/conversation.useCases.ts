import {
  CreateConversationResponse,
  GetConversationRequest,
  GetConversationResponse,
} from "./types";
import { IConversationRepository } from "./repositories/conversation-interface";

export class CreateConversationUseCase {
  constructor(private conversationRepository: IConversationRepository) {}

  async execute(): Promise<CreateConversationResponse> {
    const conversation = await this.conversationRepository.create();

    return { conversation: conversation };
  }
}

export class GetConversationUseCase {
  constructor(private conversationRepository: IConversationRepository) {}

  async execute({
    conversationId,
  }: GetConversationRequest): Promise<GetConversationResponse> {
    const allconversation = await this.conversationRepository.findById(
      conversationId
    );

    return { conversation: allconversation };
  }
}
