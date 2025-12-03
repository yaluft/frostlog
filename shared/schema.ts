import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, bigint, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const logEntries = pgTable("log_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull(), // YYYY-MM-DD format
  timeSlot: text("time_slot").notNull(), // "06:00 AM", "12:00 PM", "04:00 PM"
  shoveled: boolean("shoveled").notNull().default(false),
  salted: boolean("salted").notNull().default(false),
  notes: text("notes"),
  completed: boolean("completed").notNull().default(false),
  timestamp: bigint("timestamp", { mode: "number" }), // When logged
  beforeImage: text("before_image"), // URL or base64
  afterImage: text("after_image"), // URL or base64
  
  // Volunteer tracking
  volunteerStatus: text("volunteer_status").notNull().default('none'), // 'none' | 'pending' | 'assigned'
  volunteerName: text("volunteer_name"),
  
  // Time tracking
  imageTimestamp: bigint("image_timestamp", { mode: "number" }), // From photo metadata
  submissionTimestamp: bigint("submission_timestamp", { mode: "number" }), // When submitted
  isMetadataTime: boolean("is_metadata_time").default(false),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertLogEntrySchema = createInsertSchema(logEntries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertLogEntry = z.infer<typeof insertLogEntrySchema>;
export type LogEntry = typeof logEntries.$inferSelect;
