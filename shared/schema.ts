import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const birthdayWishes = pgTable("birthday_wishes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertBirthdayWishSchema = createInsertSchema(birthdayWishes).pick({
  name: true,
  message: true,
}).extend({
  name: z.string().trim().min(1, "Name is required").max(60, "Name must be 60 characters or less"),
  message: z.string().trim().min(1, "Message is required").max(500, "Message must be 500 characters or less"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertBirthdayWish = z.infer<typeof insertBirthdayWishSchema>;
export type BirthdayWish = typeof birthdayWishes.$inferSelect;
