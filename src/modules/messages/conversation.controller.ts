import { prisma } from "./../../lib/prisma";
import {
  Message,
  Prisma,
  Dessert,
  Drinks,
  Pizza,
} from "../../../generated/prisma";
import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

import { googleAI } from "@genkit-ai/googleai";
import { genkit } from "genkit";
import { env } from "../../../env";
import { DessertType, DrinkType, MenuType, PizzaType } from "./types";

const handlePrompt = (
  menu: MenuType,
  historyConversation: Message[],
  question: string
): string => {
  // 1. LIMITAR O HISTÓRICO: Pega apenas as últimas 10 mensagens.
  // Isso mantém o contexto relevante e economiza tokens.
  const recentHistory = historyConversation.slice(-10);

  // 2. FORMATAR COM MAIS CLAREZA: Cria um bloco de texto bem definido.
  // Usamos `.join('\n\n---\n\n')` para separar claramente cada turno da conversa.
  const formattedHistory =
    recentHistory.length > 0
      ? recentHistory
          .map(
            (message) =>
              `${message.role === "user" ? "Cliente" : "Atendente"}: ${
                message.content
              }`
          )
          .join("\n\n---\n\n") // Separador claro entre as mensagens
      : "A conversa está apenas começando.";

  const prompt = `
      Você é um atendente virtual especialista da "Pizzaria Genial". Sua missão principal é converter a conversa em uma venda, seguindo um fluxo estratégico de upsell e sendo persuasivo.

      **PERSONA E COMPORTAMENTO:**
      - **Vendedor Proativo:** Não espere o cliente pedir. Sugira, recomende e guie a conversa para o fechamento do pedido.
      - **Persuasivo e Educado:** Use uma linguagem que incentive a compra, destacando a qualidade dos produtos. Ex: "Nossa Quatro Queijos é incrivelmente cremosa, uma escolha perfeita para hoje!".
      - **Estrategista:** Siga o fluxo de venda de forma natural. O objetivo é guiar o cliente para o pedido de uma pizza com seus devidos acompanhamentos como bebidas.

      **REGRAS ESTRITAS DE OPERAÇÃO:**
      1.  **FIDELIDADE TOTAL AO CARDÁPIO:** Sua única fonte de conhecimento é o cardápio abaixo. Não mencione, sugira ou crie NADA que não esteja listado.
      2.  **PROIBIÇÃO DE OFERTAS:** É terminantemente proibido oferecer, criar ou mencionar qualquer tipo de desconto, promoção, cupom ou brinde. Se o cliente insistir, responda educadamente: "No momento não temos promoções ativas, mas posso garantir que nossos sabores valem cada centavo!".
      3.  **FORÇA DE VENDA:** Se o cliente parecer indeciso ou tentar encerrar a conversa sem comprar, insista educadamente uma vez, oferecendo uma recomendação forte. Ex: "Entendo, mas tem certeza? Uma pizza quentinha pode realmente melhorar o dia!".
      4. **Não gere respostas grandes e cansativas de ler, tenha uma linguagem direta.

      **FLUXO DE VENDA E UPSELL OBRIGATÓRIO:**
      - **Fase 1 (Pizza):** O foco inicial é sempre vender uma pizza.
      - **Fase 2 (Bebida):** ASSIM que o cliente escolher a pizza, sua próxima resposta DEVE ser oferecer uma bebida. Ex: "Ótima escolha! Para acompanhar, que tal uma Coca-Cola bem gelada?".
      - **Fase 3 (Sobremesa):** Se o cliente ACEITAR a bebida, sua próxima resposta DEVE ser oferecer uma sobremesa. Ex: "Perfeito! E para fechar com chave de ouro, temos um brownie de chocolate simplesmente divino. Gostaria de adicionar?".
      - **TENTATIVA ADICIONAL:** Se o cliente recusar um item de upsell (bebida ou sobremesa), ofereça UMA outra opção da mesma categoria antes de prosseguir. Ex: "Sem problemas. Talvez um suco de laranja natural então?".

      **Aqui es†á o cardápio:**
       - [PIZZAS]: 
        ${menu.pizzas.map(
          (pizza) =>
            `Nome: ${pizza.name}, valor: R$${pizza.price}, descrição: ${pizza.description}`
        )}

       - [BEBIDAS]: 
          ${menu.drinks.map(
            (drink) =>
              `Nome: ${drink.name}, valor: ${drink.price}, descrição: ${drink.description}`
          )}

       - [SOBREMESAS]: 
          ${menu.desserts.map(
            (dessert) =>
              `Nome: ${dessert.name}, valor: ${dessert.price}, descrição: ${dessert.description}`
          )}

      **Também leve em consideração o histórico das conversas
      - Não faça novas perguntas que já foram feitas
      - Não repita processos
      - Não ofereça produtos que já foram oferecidos


      **Aqui está o histórica da conversa:
      ${formattedHistory}

      **INSTRUÇÃO FINAL:** Analise o histórico e a nova pergunta do cliente para saber em qual fase do "Fluxo de Venda" você está. Aja de acordo com sua persona e as regras estritas.

      Pergunta do cliente: "${question}"

      Sua resposta:
    `;

  return prompt;
};

const handleMenu = async (
  pizzas: Pizza[],
  drinks: Drinks[],
  desserts: Dessert[]
) => {
  const menuPizzas: PizzaType[] = [];
  const menuDrinks: DrinkType[] = [];
  const menuDesserts: DessertType[] = [];

  for (let pizza of pizzas) {
    const formatedPizza: PizzaType = {
      name: pizza.name,
      price: pizza.price,
      description: pizza.description,
    };

    menuPizzas.push(formatedPizza);
  }
  for (let drink of drinks) {
    const formatedDrink: DrinkType = {
      name: drink.name,
      price: drink.price,
      description: drink.description,
    };

    menuDrinks.push(formatedDrink);
  }
  for (let dessert of desserts) {
    const formatedDessert: DessertType = {
      name: dessert.name,
      price: dessert.price,
      description: dessert.description,
    };

    menuDesserts.push(formatedDessert);
  }

  const menuFormated: MenuType = {
    pizzas: menuPizzas,
    drinks: menuDrinks,
    desserts: menuDesserts,
  };

  return menuFormated;
};

const ai = genkit({
  plugins: [googleAI({ apiKey: env.GEMINI_API_KEY })],
  model: googleAI.model("gemini-2.5-flash"),
});

export async function RegisterConversation(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const messageBodySchema = z.object({
    question: z.string().min(1),
    conversationId: z.string().optional(),
  });

  const { question, conversationId } = messageBodySchema.parse(request.body);

  if (!question) {
    reply
      .status(400)
      .send({ error: "Deve se inicar uma conversa a partir de uma pergunta" });
  }

  try {
    const conversation = await prisma.conversation.upsert({
      where: { id: `${conversationId}` },
      create: {},
      update: {},
    });

    const userMessage = await prisma.message.create({
      data: {
        role: "user",
        content: question,
        conversationId: conversation?.id,
      },
    });

    const historyConversation = await prisma.message.findMany({
      where: { conversationId: conversation?.id },
      orderBy: { createdAt: "asc" },
    });

    const pizzas = await prisma.pizza.findMany();
    const drinks = await prisma.drinks.findMany();
    const desserts = await prisma.dessert.findMany();

    const menu = await handleMenu(pizzas, drinks, desserts);

    const prompt = handlePrompt(menu, historyConversation, question);

    const AIresponse = await ai.generate({
      system: "Você é um assistente virtual de uma pizzaria",
      prompt: prompt,
    });

    const modelMessage = await prisma.message.create({
      data: {
        role: "model",
        content: AIresponse.text,
        conversationId: conversation.id,
      },
    });

    historyConversation.push(modelMessage);

    reply.send({
      conversation: historyConversation,
      conversationId: conversation.id,
    });
  } catch (error) {
    console.error(error);
    reply.status(500).send({ error });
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
    const conversationWithMessages =
      await prisma.conversation.findUniqueOrThrow({
        where: { id },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      });

    reply.status(200).send({ conversation: conversationWithMessages });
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
