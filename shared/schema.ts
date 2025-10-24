import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Token schema for DEX
export const tokens = pgTable("tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symbol: text("symbol").notNull(),
  name: text("name").notNull(),
  address: text("address").notNull().unique(),
  decimals: integer("decimals").notNull().default(18),
  logoUrl: text("logo_url"),
  chainId: integer("chain_id").notNull().default(1),
});

// Swap settings schema
export const swapSettings = pgTable("swap_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  slippage: decimal("slippage", { precision: 5, scale: 2 }).notNull().default("0.50"),
  deadline: integer("deadline").notNull().default(20), // in minutes
  expertMode: boolean("expert_mode").notNull().default(false),
});

export const insertTokenSchema = createInsertSchema(tokens).omit({
  id: true,
});

export const insertSwapSettingsSchema = createInsertSchema(swapSettings).omit({
  id: true,
});

export type InsertToken = z.infer<typeof insertTokenSchema>;
export type Token = typeof tokens.$inferSelect;
export type InsertSwapSettings = z.infer<typeof insertSwapSettingsSchema>;
export type SwapSettings = typeof swapSettings.$inferSelect;

// Frontend-only types for swap functionality
export interface SwapQuote {
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  exchangeRate: string;
  priceImpact: string;
  fee: string;
  route: string[];
}

export interface TokenWithBalance extends Token {
  balance?: string;
  balanceUSD?: string;
}
