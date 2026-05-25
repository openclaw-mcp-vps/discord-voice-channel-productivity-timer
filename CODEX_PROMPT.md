# Build Task: discord-voice-channel-productivity-timer

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: discord-voice-channel-productivity-timer
HEADLINE: Track productive focus time in Discord voice channels
WHAT: Monitors Discord voice channel activity to track deep work sessions, breaks, and productivity patterns for remote teams
WHY: Remote teams using Discord for coworking lack visibility into actual productive time vs social chat
WHO PAYS: Remote development teams and online study groups
NICHE: discord-productivity
PRICE: $$8/mo

ARCHITECTURE SPEC:
A Next.js web app that integrates with Discord's API to monitor voice channel activity and track productive focus sessions. Users authenticate with Discord, configure tracking settings, and view analytics dashboards showing focus time, break patterns, and team productivity metrics.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/api/auth/discord/route.ts
- app/api/discord/webhook/route.ts
- app/api/sessions/route.ts
- app/api/checkout/route.ts
- components/ui/timer-display.tsx
- components/ui/analytics-chart.tsx
- components/ui/channel-selector.tsx
- lib/discord-client.ts
- lib/session-tracker.ts
- lib/database.ts
- lib/lemon-squeezy.ts

DEPENDENCIES: next, tailwindcss, discord.js, @lemonsqueezy/lemonsqueezy.js, prisma, @prisma/client, next-auth, recharts, lucide-react, date-fns

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/discord-voice-channel-productivity-timer
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e5ce4-28dd-7cf2-81c7-deb48fd03f4c
--------
user
# Build Task: discord-voice-channel-productivity-timer

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: discord-v
Please fix the above errors and regenerate.