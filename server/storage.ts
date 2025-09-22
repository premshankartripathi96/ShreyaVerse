import { type User, type InsertUser, type BirthdayWish, type InsertBirthdayWish, users, birthdayWishes } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createBirthdayWish(wish: InsertBirthdayWish): Promise<BirthdayWish>;
  getAllBirthdayWishes(): Promise<BirthdayWish[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private birthdayWishes: Map<string, BirthdayWish>;

  constructor() {
    this.users = new Map();
    this.birthdayWishes = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createBirthdayWish(insertWish: InsertBirthdayWish): Promise<BirthdayWish> {
    const id = randomUUID();
    const wish: BirthdayWish = { ...insertWish, id, createdAt: new Date() };
    this.birthdayWishes.set(id, wish);
    return wish;
  }

  async getAllBirthdayWishes(): Promise<BirthdayWish[]> {
    return Array.from(this.birthdayWishes.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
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

  async createBirthdayWish(insertWish: InsertBirthdayWish): Promise<BirthdayWish> {
    const [wish] = await db
      .insert(birthdayWishes)
      .values(insertWish)
      .returning();
    return wish;
  }

  async getAllBirthdayWishes(): Promise<BirthdayWish[]> {
    return await db.select().from(birthdayWishes).orderBy(desc(birthdayWishes.createdAt));
  }
}

export const storage = new DatabaseStorage();
