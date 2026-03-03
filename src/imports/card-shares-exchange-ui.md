Design a FINAL high-fidelity web app UI (no wireframes) for a “Card Shares Exchange” where users trade fractional shares of real trading cards (sports cards / Pokémon cards) and can redeem the physical card once they own 100%.

Core concept:
- Asset = a real physical card stored in a vault/custody.
- Each card is split into 100 shares (default).
- Price is real-time and changes like a stock/crypto market.
- Trades are instant: the exchange provides liquidity (AMM/market-maker style). Users do not need a direct buyer/seller match.
- Revenue model: trading fee per transaction.
- Redemption: if user owns 100/100 shares, they can redeem the physical card. Shipping cost is paid by buyer during redemption.

Style requirements (FINAL DESIGN):
- Look like a clean stock/crypto exchange UI (high readability, data-dense, minimal decoration).
- Light theme default. Add a small optional Dark theme preview in the design system area (not required, but nice).
- Use a tight 8pt spacing system, subtle borders, minimal shadows.
- Tables/panels/tabs/segmented controls, not big marketing cards.
- Numbers right-aligned, tabular/monospace style for prices/percentages.
- Use small thumbnails/icons for cards but keep UI primarily table-driven.

Deliverable structure:
Create 2 pages:
1) “FINAL UI”
2) “PROTOTYPE”
Do not create low-fi wireframes. Build everything as polished Hi-Fi UI with realistic copy and realistic sample data.

Required screens (frames) on FINAL UI page:
A) Landing (minimal, product-like)
- Headline: “Trade Card Shares. Redeem the Real Card.”
- Subtext: explain instant buy/sell and 100% redemption
- CTA: “Explore Markets”
- Secondary: “How Redemption Works”
- Trust strip: Custody/Vault, Transparent fees, Physical redemption

B) Markets (primary screen)
- A Markets table (not card grid)
- Filters relevant to cards:
- Category: Sports / Pokémon
- League/Set, Year, Player/Character search
- Grade (PSA 10, PSA 9, BGS, Raw)
- Verified/Vaulted only toggle
- Table columns:
- Card (thumbnail + name)
- Ticker (short code)
- Last Price
- 24h Change %
- 24h Volume
- Liquidity (or Depth)
- Shares Available (% or remaining)
- Action: Trade
- Search bar + sort dropdown (Price / Change / Volume / Liquidity)

C) Trading (Card Market page) – like an exchange terminal
Layout:
- Left: Price chart panel with timeframe controls (1H/1D/1W/1M) + basic stats (Last, 24h high/low, volume)
- Right: Trade panel with Buy/Sell tabs
- Order type: “Instant” (default). Optional “Limit (coming soon)” disabled.
- Input mode toggle: Buy by Shares / Buy by Amount ($)
- Shows estimated shares, fees, total
- Trading fee displayed clearly (e.g., 0.5%)
- Buttons: “Instant Buy” / “Instant Sell”
- Bottom tabs:
- Recent Trades (table)
- My Orders (placeholder)
- Card Info (vault location, grade, certification, notes)
- Redemption (shows requirement: “100/100 shares to redeem”)

D) Portfolio (Holdings & completion)
- Summary: Total Equity, Available Cash, Unrealized P&L
- Holdings table:
- Card, Shares owned, Avg entry, Mark price, Value, P&L, Completion bar (e.g., 72/100)
- CTA per row: “Buy remaining” and “Trade”
- A “Redeemable” section:
- When a holding reaches 100/100 shares, show a highlighted card row with “Redeem Physical Card” enabled.

E) Redeem Flow (final polished UI)
- Step 1: Confirm ownership (100/100), show vault card info
- Step 2: Shipping address form
- Step 3: Shipping cost estimate + user pays shipping (card on file / payment method UI placeholder)
- Step 4: Confirmation screen + status timeline
- Status states: Pending → Processing → Shipped → Delivered
- Add a “Tracking” placeholder

F) Trust / How it works (simple but convincing)
- Explain: Custody/Vaulting → Trading shares → Redeem physical
- Fees: trading fee, shipping fee paid by user on redemption
- Risk disclaimer (short, not legal-heavy)

Navigation / layout rules:
- Top nav with: Markets, Portfolio, Redeem, Trust, Search, Sign in/Profile
- Keep everything consistent, compact, and readable.

Prototype interactions (on PROTOTYPE page):
Primary demo flow:
1) Landing CTA “Explore Markets” → Markets
2) Clicking “Trade” on any row → Trading screen
3) In Trading screen:
- Changing buy shares/amount updates estimates and totals
- Clicking Instant Buy shows confirm modal → then navigates to Portfolio and increases shares owned for that card (simulated)
4) In Portfolio:
- If shares reach 100/100, “Redeem Physical Card” becomes enabled
- Clicking Redeem → Redeem Flow steps → final status screen

Use Smart Animate where appropriate, modals for confirmation, and small toasts for success actions.
Everything should be demo-ready, polished, and cohesive.