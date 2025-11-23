import { z } from "zod";
import { pgTable, serial, varchar, text, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";

// User favorites table
export const favorites = pgTable("favorites", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  itemType: varchar("item_type").notNull(), // "sport" or "game-category"
  itemSlug: varchar("item_slug").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// User notes table
export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  sportSlug: varchar("sport_slug").notNull(),
  weekNumber: integer("week_number"), // null for general notes
  noteText: text("note_text").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Zod schemas for favorites
export const insertFavoriteSchema = createInsertSchema(favorites).omit({ 
  id: true,
  createdAt: true,
});
export const selectFavoriteSchema = createSelectSchema(favorites);
export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = z.infer<typeof insertFavoriteSchema>;

// Zod schemas for notes
export const insertNoteSchema = createInsertSchema(notes).omit({ 
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const selectNoteSchema = createSelectSchema(notes);
export type Note = typeof notes.$inferSelect;
export type InsertNote = z.infer<typeof insertNoteSchema>;

export const sportUnitSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  stage: z.string(),
  imageUrl: z.string().optional(),
  activityCardsUrl: z.string(),
  category: z.enum(["sport-specific", "game-category", "inclusive-adaptive"]),
  weeks: z.array(z.object({
    week: z.number(),
    focus: z.string(),
    fastStart: z.string(),
    skillDevelopment: z.array(z.string()),
    modifiedGames: z.string(),
    reflection: z.string(),
    videoUrl: z.string().optional(),
  })).optional(),
});

export const gameCategorySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  stage: z.string().optional(),
  imageUrl: z.string().optional(),
  activityCardsUrl: z.string().optional(),
  relatedSports: z.string().optional(),
});

export const professionalLearningResourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  type: z.enum(["e-learning", "course", "external-link"]),
  url: z.string(),
  provider: z.string().optional(),
});

export const overviewContentSchema = z.object({
  id: z.string(),
  section: z.string(),
  title: z.string(),
  content: z.string(),
  bulletPoints: z.array(z.string()).optional(),
});

export type SportUnit = z.infer<typeof sportUnitSchema>;
export type GameCategory = z.infer<typeof gameCategorySchema>;
export type ProfessionalLearningResource = z.infer<typeof professionalLearningResourceSchema>;
export type OverviewContent = z.infer<typeof overviewContentSchema>;

export const insertSportUnitSchema = sportUnitSchema.omit({ id: true });
export const insertGameCategorySchema = gameCategorySchema.omit({ id: true });
export const insertProfessionalLearningResourceSchema = professionalLearningResourceSchema.omit({ id: true });
export const insertOverviewContentSchema = overviewContentSchema.omit({ id: true });

export type InsertSportUnit = z.infer<typeof insertSportUnitSchema>;
export type InsertGameCategory = z.infer<typeof insertGameCategorySchema>;
export type InsertProfessionalLearningResource = z.infer<typeof insertProfessionalLearningResourceSchema>;
export type InsertOverviewContent = z.infer<typeof insertOverviewContentSchema>;
