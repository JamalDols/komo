"use server";

import { db } from "@/db";
import { plates, ingredients, weeklyPlan, shoppingList } from "@/db/schema";
import { eq, asc, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getPlates() {
  return await db.query.plates.findMany({
    with: {
      ingredients: true,
    },
    orderBy: [asc(plates.name)],
  });
}

export async function createPlate(name: string, pIngredients: string[]) {
  const [newPlate] = await db.insert(plates).values({ name }).returning();

  if (pIngredients.length > 0) {
    const ingredientsData = pIngredients.map((ing) => ({
      plateId: newPlate.id,
      name: ing,
    }));
    await db.insert(ingredients).values(ingredientsData);
  }

  revalidatePath("/");
}

export async function getWeeklyPlan() {
  return await db.query.weeklyPlan.findMany({
    with: {
      plate: {
        with: {
          ingredients: true,
        },
      },
    },
  });
}

export async function updateWeeklyPlan(dayOfWeek: number, mealType: "lunch" | "dinner", plateId: number) {
  const existing = await db
    .select()
    .from(weeklyPlan)
    .where(and(eq(weeklyPlan.dayOfWeek, dayOfWeek), eq(weeklyPlan.mealType, mealType)));

  if (existing.length > 0) {
    await db.update(weeklyPlan).set({ plateId }).where(eq(weeklyPlan.id, existing[0].id));
  } else {
    await db.insert(weeklyPlan).values({
      dayOfWeek,
      mealType,
      plateId,
    });
  }

  revalidatePath("/");
}

export async function clearWeeklyPlanSlot(dayOfWeek: number, mealType: "lunch" | "dinner") {
  await db.delete(weeklyPlan).where(and(eq(weeklyPlan.dayOfWeek, dayOfWeek), eq(weeklyPlan.mealType, mealType)));
  revalidatePath("/");
}

export async function generateShoppingList() {
  const plan = await db.query.weeklyPlan.findMany({
    with: {
      plate: {
        with: {
          ingredients: true,
        },
      },
    },
  });

  const ingredientSet = new Set<string>();
  for (const item of plan) {
    if (item.plate && item.plate.ingredients) {
      for (const ing of item.plate.ingredients) {
        ingredientSet.add(ing.name.toLowerCase().trim());
      }
    }
  }

  await db.delete(shoppingList);

  if (ingredientSet.size > 0) {
    const data = Array.from(ingredientSet).map((name) => ({
      name,
      isBought: false,
    }));
    await db.insert(shoppingList).values(data);
  }

  revalidatePath("/");
}

export async function getShoppingList() {
  return await db.select().from(shoppingList).orderBy(asc(shoppingList.name));
}

export async function toggleShoppingItem(id: number, isBought: boolean) {
  await db.update(shoppingList).set({ isBought }).where(eq(shoppingList.id, id));
  revalidatePath("/");
}
