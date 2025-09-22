import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBirthdayWishSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Birthday wishes endpoints
  app.get("/api/birthday-wishes", async (req, res) => {
    try {
      const wishes = await storage.getAllBirthdayWishes();
      res.json(wishes);
    } catch (error) {
      console.error("Error getting birthday wishes:", error);
      res.status(500).json({ error: "Failed to get birthday wishes" });
    }
  });

  app.post("/api/birthday-wishes", async (req, res) => {
    try {
      const validatedData = insertBirthdayWishSchema.parse(req.body);
      const wish = await storage.createBirthdayWish(validatedData);
      res.status(201).json(wish);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid request data", details: error.errors });
      } else {
        console.error("Error creating birthday wish:", error);
        res.status(500).json({ error: "Failed to create birthday wish" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
