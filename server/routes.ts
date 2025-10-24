import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTokenSchema, insertSwapSettingsSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Token routes
  
  // GET /api/tokens - Get all tokens
  app.get("/api/tokens", async (req, res) => {
    try {
      const tokens = await storage.getAllTokens();
      res.json(tokens);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tokens" });
    }
  });

  // GET /api/tokens/:id - Get single token
  app.get("/api/tokens/:id", async (req, res) => {
    try {
      const token = await storage.getToken(req.params.id);
      if (!token) {
        return res.status(404).json({ error: "Token not found" });
      }
      res.json(token);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch token" });
    }
  });

  // GET /api/tokens/address/:address - Get token by address
  app.get("/api/tokens/address/:address", async (req, res) => {
    try {
      const token = await storage.getTokenByAddress(req.params.address);
      if (!token) {
        return res.status(404).json({ error: "Token not found" });
      }
      res.json(token);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch token" });
    }
  });

  // POST /api/tokens - Create new token
  app.post("/api/tokens", async (req, res) => {
    try {
      const validatedData = insertTokenSchema.parse(req.body);
      const token = await storage.createToken(validatedData);
      res.status(201).json(token);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid token data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create token" });
    }
  });

  // Swap quote routes
  
  // GET /api/swap/quote - Get swap quote
  app.get("/api/swap/quote", async (req, res) => {
    try {
      const { fromToken, toToken, amount } = req.query;
      
      if (!fromToken || !toToken || !amount) {
        return res.status(400).json({ 
          error: "Missing required parameters: fromToken, toToken, amount" 
        });
      }

      if (isNaN(parseFloat(amount as string))) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const quote = await storage.getSwapQuote(
        fromToken as string,
        toToken as string,
        amount as string
      );
      
      res.json(quote);
    } catch (error) {
      res.status(500).json({ error: "Failed to get swap quote" });
    }
  });

  // Settings routes
  
  // GET /api/settings - Get user settings
  app.get("/api/settings", async (req, res) => {
    try {
      const userId = req.query.userId as string | undefined;
      const settings = await storage.getSettings(userId);
      
      if (!settings) {
        // Return default settings if none exist
        return res.json({
          slippage: "0.50",
          deadline: 20,
          expertMode: false,
        });
      }
      
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  // PUT /api/settings - Update settings
  app.put("/api/settings", async (req, res) => {
    try {
      const validatedData = insertSwapSettingsSchema.parse(req.body);
      const settings = await storage.updateSettings(validatedData);
      res.json(settings);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid settings data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update settings" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
