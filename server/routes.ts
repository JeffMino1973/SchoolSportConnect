import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/sports", async (_req, res) => {
    try {
      const sports = await storage.getSports();
      res.json(sports);
    } catch (error) {
      console.error("Error fetching sports:", error);
      res.status(500).json({ error: "Failed to fetch sports" });
    }
  });

  app.get("/api/sports/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const sport = await storage.getSportBySlug(slug);
      
      if (!sport) {
        return res.status(404).json({ error: "Sport not found" });
      }
      
      res.json(sport);
    } catch (error) {
      console.error("Error fetching sport:", error);
      res.status(500).json({ error: "Failed to fetch sport" });
    }
  });

  app.get("/api/game-categories", async (_req, res) => {
    try {
      const categories = await storage.getGameCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching game categories:", error);
      res.status(500).json({ error: "Failed to fetch game categories" });
    }
  });

  app.get("/api/game-categories/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const category = await storage.getGameCategoryBySlug(slug);
      
      if (!category) {
        return res.status(404).json({ error: "Game category not found" });
      }
      
      res.json(category);
    } catch (error) {
      console.error("Error fetching game category:", error);
      res.status(500).json({ error: "Failed to fetch game category" });
    }
  });

  app.get("/api/resources", async (_req, res) => {
    try {
      const resources = await storage.getResources();
      res.json(resources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      res.status(500).json({ error: "Failed to fetch resources" });
    }
  });

  app.get("/api/overview", async (_req, res) => {
    try {
      const content = await storage.getOverviewContent();
      res.json(content);
    } catch (error) {
      console.error("Error fetching overview content:", error);
      res.status(500).json({ error: "Failed to fetch overview content" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
