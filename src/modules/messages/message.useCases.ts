import { genkit } from "genkit";
import { prisma } from "../../lib/prisma";
import { handlePrompt } from "./handlers";
import { RegisterServiceRequest, RegisterServiceResponse } from "./types";
import googleAI from "@genkit-ai/googleai";
import { env } from "../../../env";
import { IMessageRepository } from "./repositories/message-inteface-repository";

const ai = genkit({
  plugins: [googleAI({ apiKey: env.GEMINI_API_KEY })],
  model: googleAI.model("gemini-2.5-flash"),
});

export class RegisterMessageUseCase {
  constructor(private messageRepository: IMessageRepository) {}

  async execute({
    question,
    role,
    conversationId,
  }: RegisterServiceRequest): Promise<RegisterServiceResponse> {
    const userMessage = await this.messageRepository.create(
      conversationId,
      role,
      question
    );

    const historyConversation =
      await this.messageRepository.findAllByConversationId(conversationId);

    const pizzas = await prisma.pizza.findMany({
      select: { name: true, price: true, description: true },
    });
    const drinks = await prisma.drinks.findMany({
      select: { name: true, description: true, price: true },
    });
    const desserts = await prisma.dessert.findMany({
      select: { name: true, price: true, description: true },
    });

    const prompt = handlePrompt(
      { pizzas, drinks, desserts },
      historyConversation,
      question
    );

    console.log(prompt);

    const AIresponse = await ai.generate({
      system: "Você é um assistente virtual de uma pizzaria",
      prompt: prompt,
    });

    const modelMessage = await this.messageRepository.create(
      conversationId,
      "model",
      AIresponse.text
    );

    historyConversation.push(modelMessage);

    return {
      histoyConversation: historyConversation,
      conversationId,
    };
  }
}
