# Meridian — Financial Intelligence Interface

Meridian is a premium financial intelligence cockpit designed to represent money, markets, and risk through a calm, editorial, and cinematic interface.

## Tech Stack
- **Framework**: Next.js 16 (Webpack) / React 19 / TypeScript
- **Styling**: Tailwind CSS
- **Motion**: Framer Motion
- **Charts**: Recharts
- **Database**: Prisma with SQLite

## Core Core Views
1. **Overview**: Brand landing page with background layout effects, floating elements, and a live market ticker.
2. **Onboarding**: Refined multi-step mock credential connection and portfolio risk onboarding flow.
3. **Dashboard**: Financial cockpit summarizing net worth, liquid asset distributions, risk thresholds, and active assets.
4. **Story Mode**: Interactive scroll-driven narrative analyzing the mechanics of a historical VIX volatility event.

## Local Development

1. **Install dependencies**:
   ```bash
   pnpm install
   ```
2. **Generate Database**:
   ```bash
   pnpm db:generate
   pnpm db:push
   ```
3. **Run Dev Server**:
   ```bash
   pnpm run dev
   ```
4. **Build Production**:
   ```bash
   pnpm run build
   ```

## Vercel Deployment
The repository is optimized for Vercel. Connect the project to Vercel, and it will automatically detect the Next.js setup and build the production bundle natively.
