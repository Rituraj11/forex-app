---
name: verify
description: Build, run, and drive the ForexApp Expo app to verify changes end-to-end on the web surface.
---

# Verifying this app (Expo SDK 57, expo-router, web surface)

## Build + serve

```powershell
npx tsc --noEmit                    # fast sanity only; not evidence
npx expo export --platform web      # static-renders all routes; catches render crashes
npx --yes serve dist -l 4173        # serve the export (run in background)
```

The export's static-rendering pass executes every screen's initial render — a build failure
here usually means a real runtime bug, not just a bundling issue.

## Drive it headlessly

Use `puppeteer-core` (install in a scratch dir, NOT this project) against system Chrome at
`C:\Program Files\Google\Chrome\Application\chrome.exe`. A known-good driver script lives in the
session scratchpad as `drive.js`; it covers sign-in/role/tab flows with screenshots.

Gotchas learned the hard way:

- RN-web renders text as leaf `<div dir="auto">` — find by exact trimmed textContent, then walk
  up to the nearest `[tabindex]` ancestor before clicking (Pressables).
- Input *placeholders* are not text nodes; assert them via `input[placeholder="..."]`.
- To replace text in an input: click, Ctrl+A, Backspace, then type. Triple-click select is
  unreliable and appends instead.
- Emulate dark/light with `page.emulateMediaFeatures([{name:'prefers-color-scheme', ...}])`.
- Session persists in localStorage key `forexapp.session-user-id`; remove it + reload to force
  the signed-out state.

## Flows worth driving

- Demo sign-ins: `arjun@forexapp.com` (Member) / `admin@forexapp.com` (Super Admin), password
  `demo1234` — buttons on the sign-in screen prefill these.
- Member must NOT see the Manage tab, and a direct `/manage` visit must bounce to Home.
- Admin: Manage tab → user row → role change shows inline confirm (no Alert — RN-web Alert is
  a no-op, which is why confirmation is inline UI).
- Sign-up referral field: bad code → "No member found with this code."; `FX-ARJ7K` → "✓ Referred
  by Arjun Mehta".
- Home "today" figure must be non-zero (regression: date-only strings parsed as UTC once dropped
  today's earning entry; parse with `parseISODate` from `src/lib/format.ts`).
