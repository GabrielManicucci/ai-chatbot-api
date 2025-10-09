import { RegisterMessageUseCase } from "./message.useCases";
import { MessageRepository } from "./repositories/message-repository";

export function RegisterMessageFactory() {
  const messageRepository = new MessageRepository();
  const registerMessageUseCase = new RegisterMessageUseCase(messageRepository);

  return registerMessageUseCase;
}
