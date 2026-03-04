import { InferSelectModel } from "drizzle-orm";
import { plates, ingredients, weeklyPlan, shoppingList } from "@/db/schema";

export type Ingredient = InferSelectModel<typeof ingredients>;
export type Plate = InferSelectModel<typeof plates> & {
  ingredients: Ingredient[];
};
export type WeeklyPlanEntry = InferSelectModel<typeof weeklyPlan> & {
  plate?: Plate;
};
export type ShoppingListItem = InferSelectModel<typeof shoppingList>;
