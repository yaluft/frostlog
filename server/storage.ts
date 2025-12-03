import { users, logEntries, type User, type InsertUser, type LogEntry, type InsertLogEntry } from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Log entry methods
  getAllLogEntries(): Promise<LogEntry[]>;
  getLogEntry(id: string): Promise<LogEntry | undefined>;
  getLogEntryBySlot(date: string, timeSlot: string): Promise<LogEntry | undefined>;
  createLogEntry(entry: InsertLogEntry): Promise<LogEntry>;
  updateLogEntry(id: string, entry: Partial<InsertLogEntry>): Promise<LogEntry | undefined>;
  deleteLogEntry(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Log entry implementations
  async getAllLogEntries(): Promise<LogEntry[]> {
    return await db
      .select()
      .from(logEntries)
      .orderBy(desc(logEntries.createdAt));
  }

  async getLogEntry(id: string): Promise<LogEntry | undefined> {
    const [entry] = await db
      .select()
      .from(logEntries)
      .where(eq(logEntries.id, id));
    return entry || undefined;
  }

  async getLogEntryBySlot(date: string, timeSlot: string): Promise<LogEntry | undefined> {
    const [entry] = await db
      .select()
      .from(logEntries)
      .where(and(
        eq(logEntries.date, date),
        eq(logEntries.timeSlot, timeSlot)
      ));
    return entry || undefined;
  }

  async createLogEntry(entry: InsertLogEntry): Promise<LogEntry> {
    const [created] = await db
      .insert(logEntries)
      .values(entry)
      .returning();
    return created;
  }

  async updateLogEntry(id: string, entry: Partial<InsertLogEntry>): Promise<LogEntry | undefined> {
    const [updated] = await db
      .update(logEntries)
      .set({ ...entry, updatedAt: new Date() })
      .where(eq(logEntries.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteLogEntry(id: string): Promise<boolean> {
    const result = await db
      .delete(logEntries)
      .where(eq(logEntries.id, id))
      .returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
