# KoinX - Tax Loss Harvesting Dashboard

Welcome! This repository contains a fully responsive, type-safe, and highly optimized **Tax Loss Harvesting Simulator** built using **React**, **TypeScript**, and **Vite** with a premium dark-mode glassmorphic theme.

This project was built as part of the KoinX Frontend Internship Assignment.

## 🚀 Key Features

### 1. Pre & After Harvesting Comparison
- **Current Position (Left)**: Renders initial STCG and LTCG profits, losses, net gains, and realised gains fetched asynchronously from the Capital Gains API.
- **Optimized Position (Right)**: Calculates updated profits, losses, and net values dynamically in real-time as assets are selected or sell quantities are modified.
- **Dynamic Tax Savings Line**: Celebrates and shows tax savings (`You're going to save ₹X`) if the optimized capital gains drop below the initial pre-harvesting gains.

### 2. Proportional Sales Engine
- Unlike a simple checkbox toggling gains on or off, you can customize the **Amount to Sell** for any selected asset.
- The simulator dynamically calculates and realizes the STCG/LTCG gains and losses **proportionally** to the amount specified, providing a much more realistic portfolio optimization tool.

### 3. Interactive Holdings Portfolio
- **Asset Search**: Live search matching coin tickers (e.g. `ETH`, `BTC`) and full names (e.g. `Ethereum`, `Bitcoin`).
- **Quick Filters**: Instantly filter holdings by `All`, `Gains` (total gains > 0), or `Losses` (total gains < 0).
- **Column Sorting**: Interactive sorting by Asset Ticker, Quantity, Current Price, STCG, or LTCG ascending or descending.
- **View All Toggle**: Keeps the interface neat by displaying a subset of holdings by default (4 rows) and expanding to reveal the full list on demand.
- **Custom Selection Controls**: Supports individual checking and batch "Select/Deselect All" matching currently filtered items.

### 4. Realistic API Integration
- Simulated API latency of **800ms** to demonstrate smooth loading skeletons, spinner indicators, and error-boundary rendering layouts.

---

## 🛠️ Tech Stack
- **Core**: React 18, TypeScript, HTML5, Vite
- **Styling**: Premium Vanilla CSS (custom glassmorphic variables, hover scale lifts, pulse glows, celebratory bounce animations)
- **Tooling**: ESLint, Vite Bundler

---

## 📁 Directory Structure
```
c:\Assigmment\
  ├── src\
  │   ├── components\
  │   │   ├── Header.tsx            # Navigation, wallet status and user profile
  │   │   ├── CapitalGainsCard.tsx  # Pre and After harvesting comparison cards
  │   │   ├── HoldingsTable.tsx     # Filterable, sortable interactive portfolio table
  │   │   ├── TaxCalculator.tsx     # State controller and harvesting calculations
  │   │   └── TaxGuide.tsx          # Educational guide on tax loss harvesting
  │   ├── data\
  │   │   └── mockData.ts           # Types and baseline Capital Gains & Holdings mock data
  │   ├── services\
  │   │   └── api.ts                # Asynchronous mock API fetch calls
  │   ├── App.tsx                   # Main entry layout integration
  │   ├── index.css                 # Premium custom utility styles and animations
  │   └── main.tsx
  ├── README.md                     # Documentation
  ├── package.json
  └── vite.config.ts
```

---

## ⚙️ Setup & Installation

Follow these steps to run the application locally:

### 1. Clone & Navigate to Project
```bash
cd c:\Assigmment
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The application will launch locally at `http://localhost:5173`. Open this URL in your web browser.

### 4. Build for Production
```bash
npm run build
```
This command compiles TypeScript types and bundles optimized assets under the `dist/` directory.

---

## 💡 Assumptions & Design Decisions
1. **Tax Savings Calculation**: The flat capital gains tax rate is assumed to be **30%** (matching Virtual Digital Assets rules under Section 115BBH in India). Tax saved is calculated as:
   `Tax Saved = (Pre-Harvesting Realised Gains - Post-Harvesting Realised Gains) * 30%`.
2. **Proportional Gain Scaling**: Realized gains/losses scale linearly based on the fraction of total holdings sold:
   `Realised Gain = Asset Gain * (Amount to Sell / Total Holdings)`.
3. **Indian Currency Formatting**: Rupee values are formatted in the standard Indian layout (`₹12,34,567`) using the `en-IN` locale.
# Tax-Harvesting
# TaxHarvesting
