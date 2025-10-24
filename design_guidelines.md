# BULLZYDRA Design Guidelines (Kuru.io Clone)

## Design Approach: Reference-Based (Crypto DEX)

**Primary Reference**: Kuru.io (exact visual match required)
**Category**: DeFi/Crypto Trading Platform
**Supporting References**: Uniswap, PancakeSwap, Jupiter Exchange

This is a utility-focused application requiring precise information hierarchy, real-time data visualization, and transaction confidence through clear visual feedback.

---

## Core Design Elements

### Typography

**Font Families**:
- Primary: `'Inter', sans-serif` (via Google Fonts CDN)
- Monospace: `'JetBrains Mono', monospace` (for addresses, numbers, prices)

**Type Scale**:
- **Hero/Display**: text-4xl to text-5xl, font-bold
- **Page Titles**: text-2xl to text-3xl, font-semibold
- **Section Headers**: text-xl, font-semibold
- **Card Titles**: text-lg, font-medium
- **Body Text**: text-base, font-normal
- **Labels/Meta**: text-sm, font-medium
- **Captions/Helper**: text-xs, font-normal
- **Prices/Numbers**: Use tabular-nums for alignment

### Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24**
- Component padding: p-4 to p-6
- Card spacing: p-6 to p-8
- Section gaps: gap-4 to gap-8
- Page margins: px-4 md:px-6 lg:px-8

**Container Strategy**:
- Main content: max-w-7xl mx-auto
- Swap cards: max-w-md (400-480px)
- Trading interface: Full width with max-w-screen-2xl
- Modals: max-w-sm to max-w-lg based on content

**Grid Patterns**:
- Token listings: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Portfolio cards: grid-cols-1 lg:grid-cols-2
- Stats/metrics: grid-cols-2 md:grid-cols-4

---

## Component Library

### Navigation & Header

**Main Header**: Full-width sticky header with blur backdrop
- Logo (left): Brand icon + "BULLZYDRA" text
- Center Navigation: Lite/Pro toggle switch with visual active state
- Right Actions: Search icon, Connect Wallet button, More menu (three dots)
- Height: h-16 to h-20
- Backdrop: backdrop-blur-lg with semi-transparent background

**Lite/Pro Toggle**: Segmented control button
- Pill-shaped container with rounded-full
- Active state: Lime green background with white text
- Inactive state: Transparent with muted text
- Smooth slide animation on selection

**Wallet Button**: 
- Connected state: Shows truncated address (0x1234...5678) with balance
- Includes small chain indicator icon
- Dropdown reveals: Full address (copy button), balance details, disconnect option

### Trading Interface Components

**Swap Card** (Lite Mode):
- Compact card design: rounded-2xl border with subtle shadow
- Two input sections: "You pay" and "You receive"
- Each input contains:
  - Label (top-left, text-sm)
  - Token selector button (left): Icon + Symbol + Dropdown arrow
  - Amount input (right): Large text-2xl to text-3xl, right-aligned
  - USD value (below input, text-sm, muted)
- Middle: Swap direction icon button (circular, lime green on hover)
- Bottom: Price impact, slippage, fee row (text-xs, justified)
- Swap button: Full-width, lime green, rounded-xl, h-12 to h-14

**Token Selector Modal**:
- Search bar at top: rounded-lg input with search icon
- Popular tokens section: Grid of 4-6 token chips
- Token list: Scrollable with each row showing:
  - Token icon (left)
  - Symbol + Name (stacked)
  - Balance (right, if wallet connected)
- Custom token input at bottom: Paste address field

**Settings Modal**:
- Slippage tolerance: Button group (0.1%, 0.5%, 1%) + custom input
- Transaction deadline: Number input with minutes suffix
- Expert mode: Toggle switch with warning badge
- Close button (top-right): X icon

### Pro Mode Components

**Chart Interface**:
- Full-width TradingView-style chart area
- Timeframe selector: 1m, 5m, 15m, 1H, 4H, 1D buttons (top-left of chart)
- Drawing tools toolbar (if applicable)
- Chart takes 60-70% of viewport height

**Order Book**:
- Two-column layout: Buy orders (green) | Sell orders (red)
- Each row: Price | Amount | Total
- Monospace font for alignment
- Visual depth bars behind rows
- Spread indicator in center

**Trade Panel** (Pro):
- Tabs: Market, Limit, Stop-Limit
- Similar input structure to Lite swap card
- Order type specific fields (limit price, stop price)
- Available balance display
- Buy (green) / Sell (red) action buttons

**Token Discovery Page**:
- Filter bar: Trending, New, Top Gainers, Top Volume tabs
- Search + advanced filters (chain, liquidity range, volume)
- Token cards in grid:
  - Token icon + symbol (top)
  - Price + 24h change percentage (color-coded)
  - Volume, Liquidity metrics (small text)
  - Mini sparkline chart
  - Quick action button overlay on hover

**Portfolio Page**:
- Tab navigation: Portfolio, Liquidity, Open Orders, Claim
- Portfolio tab: Asset list table
  - Columns: Asset, Balance, Value, 24h Change, Actions
  - Total value card at top
- Charts: Donut chart for allocation, line chart for value over time

**Launch Page**:
- Multi-step form wizard or single long form
- Sections: Token Details, Tokenomics, Liquidity, Launch Settings
- Input groups with labels, helper text, validation states
- Preview card (sticky sidebar) showing token as it will appear
- Launch button: Prominent, requires wallet connection

### Data Display Components

**Stats Cards**:
- Small cards (rounded-xl, p-4 to p-6)
- Label (text-sm, muted)
- Large value (text-2xl to text-3xl, font-bold)
- Change indicator (+/- percentage with color)
- Icon or mini chart

**Transaction History Table**:
- Compact rows with hover state
- Columns: Time, Type, Amount, Price, Total, Status
- Status badges: Success (green), Pending (yellow), Failed (red)
- Expandable rows for transaction details

**Price Impact Warning**:
- Inline alert when impact > threshold
- Warning (amber) or error (red) state
- Shows percentage and estimated loss

### Interactive Elements

**Buttons**:
- Primary: Lime green background, white text, rounded-xl
- Secondary: Border with lime green, transparent background
- Danger: Red background for disconnect/cancel actions
- Ghost: Transparent with hover background
- All buttons: h-10 to h-12, px-4 to px-6, font-medium

**Inputs**:
- Number inputs: Large text, right-aligned for amounts
- Text inputs: Standard height (h-10 to h-12), rounded-lg
- Focus state: Lime green ring
- Dark background with lighter border

**Dropdowns/Selects**:
- Custom styled with token icons where applicable
- Chevron indicator on right
- Dropdown menu: Dark background, rounded-xl, shadow-xl

**Toggles/Switches**:
- iOS-style toggle switches
- Active: Lime green background
- Size: Small (h-5 w-9) to Medium (h-6 w-11)

**Badges/Tags**:
- Pill-shaped: rounded-full, px-2 to px-3, text-xs
- Color-coded by context: Success (green), Warning (amber), Info (blue)

---

## Visual Effects & Polish

**Animations**: Use sparingly
- Hover states: Subtle scale (scale-105) or opacity changes
- Transitions: transition-all duration-200 ease-in-out
- Loading states: Spinner or skeleton screens
- NO distracting animations on data updates

**Shadows**:
- Cards: shadow-lg for elevated cards
- Modals: shadow-2xl
- Dropdown menus: shadow-xl

**Borders**:
- Subtle borders on cards: border border-white/10
- Active/selected states: border-lime-500

**Backdrop Effects**:
- Modals: backdrop-blur-sm with dark overlay
- Header: backdrop-blur-lg for glassmorphism effect

---

## Responsive Behavior

**Breakpoints**:
- Mobile (< 768px): Single column, stacked layout
- Tablet (768px - 1024px): Two-column grids, condensed charts
- Desktop (> 1024px): Full multi-column layouts, expanded trading interface

**Mobile Adaptations**:
- Header: Hamburger menu for navigation links
- Swap card: Full width with maintained padding
- Charts: Reduced height, simplified controls
- Tables: Horizontal scroll or card view
- Hide secondary information on very small screens

---

## Images

**No hero images** - This is a utility-focused trading application. All visual elements are functional UI components:
- Token icons: Use crypto icon libraries (via CDN)
- Chain logos: Small icons for network indicators
- No decorative imagery - focus on data and functionality

---

## Accessibility

- All interactive elements: min-h-10 (40px) touch target
- Color contrast: Ensure text meets WCAG AA on dark backgrounds
- Focus indicators: Visible lime green ring on all focusable elements
- Screen reader labels for icon-only buttons
- Keyboard navigation: Full support for all trading functions
- Error messages: Clear, actionable text with visual indicators