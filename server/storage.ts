import { 
  type Token, 
  type InsertToken,
  type SwapSettings,
  type InsertSwapSettings,
  type TokenWithBalance,
  type SwapQuote
} from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for DEX functionality
export interface IStorage {
  // Token operations
  getAllTokens(): Promise<Token[]>;
  getToken(id: string): Promise<Token | undefined>;
  getTokenByAddress(address: string): Promise<Token | undefined>;
  createToken(token: InsertToken): Promise<Token>;
  
  // Settings operations
  getSettings(userId?: string): Promise<SwapSettings | undefined>;
  updateSettings(settings: InsertSwapSettings): Promise<SwapSettings>;
  
  // Swap quote operation
  getSwapQuote(fromTokenAddress: string, toTokenAddress: string, amount: string): Promise<SwapQuote>;
}

export class MemStorage implements IStorage {
  private tokens: Map<string, Token>;
  private settings: Map<string, SwapSettings>;

  constructor() {
    this.tokens = new Map();
    this.settings = new Map();
    this.seedTokens();
  }

  // Seed initial tokens
  private seedTokens() {
    const initialTokens: Token[] = [
      {
        id: randomUUID(),
        symbol: "MON",
        name: "Monster",
        address: "0x1234567890123456789012345678901234567890",
        decimals: 18,
        logoUrl: null,
        chainId: 1,
      },
      {
        id: randomUUID(),
        symbol: "USDC",
        name: "USD Coin",
        address: "0x0987654321098765432109876543210987654321",
        decimals: 6,
        logoUrl: null,
        chainId: 1,
      },
      {
        id: randomUUID(),
        symbol: "ETH",
        name: "Ethereum",
        address: "0x0000000000000000000000000000000000000000",
        decimals: 18,
        logoUrl: null,
        chainId: 1,
      },
      {
        id: randomUUID(),
        symbol: "WETH",
        name: "Wrapped Ethereum",
        address: "0x1111111111111111111111111111111111111111",
        decimals: 18,
        logoUrl: null,
        chainId: 1,
      },
      {
        id: randomUUID(),
        symbol: "DAI",
        name: "Dai Stablecoin",
        address: "0x2222222222222222222222222222222222222222",
        decimals: 18,
        logoUrl: null,
        chainId: 1,
      },
      {
        id: randomUUID(),
        symbol: "USDT",
        name: "Tether USD",
        address: "0x3333333333333333333333333333333333333333",
        decimals: 6,
        logoUrl: null,
        chainId: 1,
      },
    ];

    initialTokens.forEach(token => this.tokens.set(token.id, token));
  }

  async getAllTokens(): Promise<Token[]> {
    return Array.from(this.tokens.values());
  }

  async getToken(id: string): Promise<Token | undefined> {
    return this.tokens.get(id);
  }

  async getTokenByAddress(address: string): Promise<Token | undefined> {
    return Array.from(this.tokens.values()).find(
      (token) => token.address.toLowerCase() === address.toLowerCase()
    );
  }

  async createToken(insertToken: InsertToken): Promise<Token> {
    const id = randomUUID();
    const token: Token = { 
      id,
      symbol: insertToken.symbol,
      name: insertToken.name,
      address: insertToken.address,
      decimals: insertToken.decimals ?? 18,
      logoUrl: insertToken.logoUrl ?? null,
      chainId: insertToken.chainId ?? 1,
    };
    this.tokens.set(id, token);
    return token;
  }

  async getSettings(userId?: string): Promise<SwapSettings | undefined> {
    const key = userId || "default";
    return this.settings.get(key);
  }

  async updateSettings(insertSettings: InsertSwapSettings): Promise<SwapSettings> {
    const key = insertSettings.userId || "default";
    const id = randomUUID();
    const settings: SwapSettings = {
      id,
      userId: insertSettings.userId ?? null,
      slippage: insertSettings.slippage ?? "0.50",
      deadline: insertSettings.deadline ?? 20,
      expertMode: insertSettings.expertMode ?? false,
    };
    this.settings.set(key, settings);
    return settings;
  }

  async getSwapQuote(
    fromTokenAddress: string,
    toTokenAddress: string,
    amount: string
  ): Promise<SwapQuote> {
    // Mock exchange rate system with proper bidirectional rates
    // Base rate: 1 unit of token = 4 USDC (for non-USDC tokens)
    // When swapping TO a non-USDC token, invert the rate
    
    const fromToken = await this.getTokenByAddress(fromTokenAddress);
    const toToken = await this.getTokenByAddress(toTokenAddress);
    
    if (!fromToken || !toToken) {
      throw new Error("Token not found");
    }

    let exchangeRate: number;
    
    // Simple mock logic: USDC is the base currency
    // Non-USDC tokens are worth 4 USDC each
    if (fromToken.symbol === "USDC") {
      // Swapping from USDC to another token: rate is 0.25 (1 USDC = 0.25 of other token)
      exchangeRate = 0.25;
    } else if (toToken.symbol === "USDC") {
      // Swapping from any token to USDC: rate is 4.00 (1 token = 4 USDC)
      exchangeRate = 4.00;
    } else {
      // Swapping between two non-USDC tokens: 1:1 rate for simplicity
      exchangeRate = 1.00;
    }

    const fromAmount = parseFloat(amount);
    const toAmount = fromAmount * exchangeRate;

    return {
      fromToken: fromTokenAddress,
      toToken: toTokenAddress,
      fromAmount: amount,
      toAmount: toAmount.toFixed(6),
      exchangeRate: exchangeRate.toFixed(2),
      priceImpact: "0.01",
      fee: "0.3",
      route: [fromTokenAddress, toTokenAddress],
    };
  }
}

export const storage = new MemStorage();
