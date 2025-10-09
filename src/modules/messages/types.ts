import {
  Dessert,
  Drinks,
  Message,
  Pizza,
  Conversation,
} from "../../../generated/prisma";

export type DrinkType = Omit<Drinks, "id" | "updatedAt" | "createdAt">;

export type PizzaType = Omit<Pizza, "id" | "updatedAt" | "createdAt">;

export type DessertType = Omit<Dessert, "id" | "updatedAt" | "createdAt">;

export type MenuType = {
  pizzas: PizzaType[];
  drinks: DrinkType[];
  desserts: DessertType[];
};

export interface RegisterServiceRequest {
  question: string;
  conversationId: string;
  role: string;
}

export interface RegisterServiceResponse {
  histoyConversation: Message[];
  conversationId: string;
}
