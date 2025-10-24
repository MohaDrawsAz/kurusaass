# BULLZYDRA - Decentralized Exchange

## Overview
BULLZYDRA is a pixel-perfect clone of Kuru.io, a sophisticated decentralized exchange (DEX) platform. The application features a beautiful dark theme with lime green accents (#a3e635) and provides both Lite mode (simple swap interface) and Pro mode (advanced trading interface).

## Current State
**Phase**: MVP Development - Phase 1 (Schema & Frontend) Complete
**Status**: Beautiful, functional Lite mode swap interface with all core UI components

## Recent Changes
- **2025-01-24**: Initial project setup
  - Created comprehensive data schemas for tokens, swap settings, and quotes
  - Built complete Lite mode UI with Header, Swap interface, Token selector, and Settings modal
  - Implemented dark theme with lime green primary color throughout
  - Added mock token data and exchange rate calculations
  - Configured design system following Kuru.io visual specifications

## Project Architecture

### Tech Stack
- **Frontend**: React + TypeScript, Wouter (routing), TanStack Query (data fetching)
- **UI Framework**: shadcn/ui + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **Storage**: In-memory storage (MemStorage) for MVP
- **Fonts**: Inter (UI), JetBrains Mono (numbers/addresses)

### Design System
- **Primary Color**: Lime Green - HSL(84, 81%, 44%) / #a3e635
- **Theme**: Dark mode only for MVP (Kuru.io uses dark theme)
- **Typography**: 
  - UI: Inter (400, 500, 600, 700, 800)
  - Monospace: JetBrains Mono for numbers, addresses, prices
- **Spacing**: Consistent 4, 6, 8, 12, 16, 20, 24 scale
- **Border Radius**: md (6px) for most elements, 2xl (16px) for cards

### File Structure
```
├── client/src/
│   ├── components/
│   │   ├── Header.tsx              # Main navigation with Lite/Pro toggle
│   │   ├── TokenSelector.tsx       # Modal for selecting tokens
│   │   ├── SettingsModal.tsx       # Swap settings (slippage, deadline, expert mode)
│   │   └── ui/                     # shadcn components
│   ├── pages/
│   │   ├── Swap.tsx                # Main swap interface (Lite mode)
│   │   └── not-found.tsx
│   └── App.tsx                     # Root component with Header integration
├── server/
│   ├── routes.ts                   # API endpoints (to be implemented)
│   └── storage.ts                  # In-memory data storage
└── shared/
    └── schema.ts                   # Data models and TypeScript types
```

## Features

### Implemented (Lite Mode)
- ✅ **Header Navigation**
  - Logo and branding
  - Lite/Pro mode toggle (segmented control)
  - Connect Wallet button with mock connection
  - More menu dropdown (Discover, Portfolio, Launch, Liquidity)
  - Search icon
  
- ✅ **Swap Interface**
  - "You pay" input card with token selector
  - "You receive" input card with token selector  
  - Swap direction button (reverses tokens)
  - Real-time amount calculations (mock 1:4 exchange rate)
  - USD value display for both inputs
  - Exchange rate, price impact, and fee display
  - Balance display for each token
  - Refresh and Settings buttons
  
- ✅ **Token Selector Modal**
  - Search functionality (by name, symbol, or address)
  - Popular tokens section (first 6 tokens)
  - Token list with icons, names, and balances
  - Selected token indicator
  - Responsive design

- ✅ **Settings Modal**
  - Slippage tolerance (presets: 0.1%, 0.5%, 1.0% + custom)
  - High slippage warning (>5%)
  - Transaction deadline (in minutes)
  - Expert mode toggle with warning badge
  - Save/Cancel actions

### Planned (Next Phases)
- ⏳ **Backend Integration** (Phase 2)
  - API endpoints for tokens, quotes, and settings
  - Real exchange rate calculations
  - Settings persistence
  
- ⏳ **Pro Mode** (Phase 3)
  - TradingView charts
  - Order book interface
  - Limit/Market order types
  - Advanced trading features
  
- ⏳ **Additional Pages**
  - Discover (token listings, trending, new tokens)
  - Portfolio (balances, liquidity, open orders, claims)
  - Launch (token creation)
  - Liquidity (vaults, staking, rewards)

## Data Models

### Token
- `id`: Unique identifier
- `symbol`: Token ticker (e.g., "MON", "USDC")
- `name`: Full token name
- `address`: Smart contract address
- `decimals`: Token decimal precision (default: 18)
- `logoUrl`: Token icon URL (optional)
- `chainId`: Blockchain network ID

### SwapSettings
- `slippage`: Maximum price slippage tolerance (%)
- `deadline`: Transaction deadline (minutes)
- `expertMode`: Bypass confirmation modals

### SwapQuote
- Exchange rate between two tokens
- Price impact calculation
- Fee information
- Routing path

## Mock Data
The application currently uses 6 mock tokens:
1. MON (Monster) - Purple icon
2. USDC (USD Coin) - Blue icon
3. ETH (Ethereum) - Blue icon
4. WETH (Wrapped Ethereum) - Pink icon
5. DAI (Dai Stablecoin) - Yellow icon
6. USDT (Tether USD) - Green icon

Exchange rate: 1 MON = 4 USDC (hardcoded for MVP)

## User Preferences
- **Design Philosophy**: Pixel-perfect match to Kuru.io reference images
- **Color Scheme**: Dark theme with lime green (#a3e635) accents
- **Typography**: Clean, modern sans-serif (Inter) with monospace for numbers
- **Interactions**: Smooth, subtle animations on hover/active states
- **Accessibility**: Proper contrast ratios, keyboard navigation, screen reader support

## Development Guidelines
- Follow design_guidelines.md religiously for all UI implementations
- Use Inter font for UI, JetBrains Mono for numbers/addresses/prices
- Maintain consistent spacing using Tailwind's spacing scale
- All interactive elements must have data-testid attributes for testing
- Use hover-elevate and active-elevate-2 utilities for button interactions
- Keep components modular and reusable
- Prioritize visual excellence - this is a design-focused application

## Next Steps
1. Implement backend API endpoints for tokens and swap quotes
2. Connect frontend to backend with proper data fetching
3. Add loading states and error handling
4. Implement actual wallet connection (MetaMask/WalletConnect)
5. Build Pro mode trading interface
6. Add remaining pages (Discover, Portfolio, Launch, Liquidity)
