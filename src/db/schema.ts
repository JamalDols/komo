import { pgTable, serial, text, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const plates = pgTable("plates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const ingredients = pgTable("ingredients", {
  id: serial("id").primaryKey(),
  plateId: integer("plate_id")
    .references(() => plates.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
});

export const platesRelations = relations(plates, ({ many }) => ({
  ingredients: many(ingredients),
  weeklyPlan: many(weeklyPlan),
}));

export const ingredientsRelations = relations(ingredients, ({ one }) => ({
  plate: one(plates, {
    fields: [ingredients.plateId],
    references: [plates.id],
  }),
}));

export const weeklyPlan = pgTable("weekly_plan", {
  id: serial("id").primaryKey(),
  dayOfWeek: integer("day_of_week").notNull(), // 0 = Lunes, ..., 6 = Domingo
  mealType: text("meal_type").notNull(), // "lunch" | "dinner"
  plateId: integer("plate_id")
    .references(() => plates.id, { onDelete: "cascade" })
    .notNull(),
});

export const weeklyPlanRelations = relations(weeklyPlan, ({ one }) => ({
  plate: one(plates, {
    fields: [weeklyPlan.plateId],
    references: [plates.id],
  }),
}));

export const shoppingList = pgTable("shopping_list", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  isBought: boolean("is_bought").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
