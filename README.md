# ForexApp

> App display name is a placeholder — change it in `src/constants/app.ts` (plus `name`/`scheme`
> in `app.json`).

An invite-only, glassmorphic React Native (Expo) app for deploying funds and tracking daily
earnings, referrals, and users. Currently runs entirely on **mock data** — the data layer is
structured so API calls can replace it later without touching the screens.

## Quick start

```bash
npm install
npm start          # Expo dev server (press a = Android, i = iOS, w = web)
```

### Demo accounts (password: `demo1234`)

| Role        | Email                |
| ----------- | -------------------- |
| Member      | `arjun@forexapp.com` |
| Super Admin | `admin@forexapp.com` |

New accounts can only be created with an existing member's referral code
(e.g. `FX-ARJ7K` for Arjun, `FX-ROOT1` for the admin). Every new user starts as a **Member**.

## Features

- **Home** — total portfolio value (funds + earnings), today's return, daily return rate with
  referral bonus, quick actions (Add fund / Refer), recent activity.
- **Earnings** — total / today / month summary, daily average, referral bonus earned, a 14/30-day
  trend chart, and a full history grouped by month.
- **Referrals** — personal referral code with copy & share, tier progress
  (5 → +0.01%, 10 → +0.02%, 20 → +0.04% daily), and the list of referred members.
- **Manage** *(Super Admin only tab)* — searchable, filterable user list; per-user detail with
  portfolio, earnings, referral info; role promotion/demotion with inline confirmation.
- **Profile** (via the top-left avatar) — personal details, referral code, and bank account
  (add/edit with basic IFSC/account validation).
- **Preferences** (via the avatar menu) — System/Light/Dark theme, notification & security toggles.
- **Auth** — sign-in plus referral-token-gated sign-up; session persists across restarts.

## Design

- Glassmorphism throughout: `expo-blur` on iOS/web, translucent fallbacks on Android.
- Full light & dark themes (`src/constants/theme.ts`), persisted preference, system-follow mode.
- Fonts: [Inter](https://fonts.google.com/specimen/Inter) for UI, [Sora](https://fonts.google.com/specimen/Sora) for display numbers. Ionicons for iconography.

## Project structure

```
src/
  app/                 expo-router routes
    (auth)/            sign-in, sign-up (redirects away when logged in)
    (app)/             auth-guarded stack
      (tabs)/          Home, Earnings, Referrals, Manage (admin-gated)
      users/[id]       admin user detail
      profile, preferences, add-funds (modal)
  components/          app header, avatar menu, domain rows
    ui/                glass design system (GlassCard, StatTile, BarChart, ...)
  context/             app-context (users/session/mutations), theme-context
  data/                mock users + deterministic earnings/transaction generators
  lib/                 INR/date formatting helpers
```

## Swapping mock data for APIs

All reads/writes go through `src/context/app-context.tsx` (`signIn`, `signUp`, `addFunds`,
`updateRole`, `aggregatesFor`, ...). Replace the internals of those functions with API calls and
the UI stays unchanged. Mock fixtures live in `src/data/mock.ts`.
