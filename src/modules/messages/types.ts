import { Dessert, Drinks, Pizza } from "../../../generated/prisma";

export type DrinkType = Omit<Drinks, "id" | "updatedAt" | "createdAt">;

export type PizzaType = Omit<Pizza, "id" | "updatedAt" | "createdAt">;

export type DessertType = Omit<Dessert, "id" | "updatedAt" | "createdAt">;

export type MenuType = {
  pizzas: PizzaType[];
  drinks: DrinkType[];
  desserts: DessertType[];
};
