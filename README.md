# Mikuu Finance Dashboard

Mikuu Finance Dashboard is a near-SaaS household finance product built with `Next.js`, `shadcn/ui`, `TypeScript`, and Supabase-ready infrastructure. It ships with demo-auth fallbacks so the full product can be explored before live credentials are added.

## What’s inside

- Owner and household-member demo auth flows
- Dashboard routes for overview, transactions, budgets, goals, accounts, insights, household, settings, and onboarding
- Manual transaction CRUD and CSV import sandbox
- Shared and private budget envelopes with goal tracking
- Plaid-ready API stub with graceful fallback when credentials are missing
- Supabase client/server helpers and starter SQL schema

## Local run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in through the seeded demo accounts.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values when you are ready to move beyond demo mode.

Required variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `PLAID_CLIENT_ID`
- `PLAID_SECRET`
- `PLAID_ENV`

## Data model starter

Starter SQL lives in [supabase/schema.sql](./supabase/schema.sql) and includes:

- `households`
- `household_members`
- `budgets`
- `transactions`
- `savings_goals`

## Product roles

- `owner`: linked accounts, settings, onboarding, and household management
- `member`: shared budgets, shared goals, and transaction entry

## Integration note

`/api/plaid/link` returns a demo payload until live env vars are present. Replace that route with a real Plaid link-token exchange when you are ready.
