# MVP 2

Changes: dashboard Today's News, 3D paddy model on dashboard (transparent, no big ground), 2D aerial farm view replaces 3D farm, Get Access form (`src/lib/access-form.ts`, Google Form script in `docs/google-form/`).

# Agriculture Ecosystem MVP (static demo)

A static, front-end-only demo of the Agriculture Ecosystem platform for Andhra Pradesh farmers.

- **No login, sign-up, onboarding, database or AI.** The landing page has **Demo** and **Get Access**; Demo opens the full app with sample data.
- All sample data lives in `src/lib/static-data.ts` (farms incl. a 3rd farm with buildings, jobs, equipment rentals, community posts, notifications, expenses, mandi prices, weather, assistant Q&A).
- Changes you make in the demo (add farm, post job, expense...) live in memory until the page is refreshed.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Adding your own pictures

Put images in `public/images/`:

- `public/images/equipment/` - file names used by equipment listings (see the `image` field in `EQUIPMENT` in `static-data.ts`).
- `public/images/jobs/`, `public/images/farms/` - ready for more pictures.

If a picture is missing, an icon is shown instead.

See `AGENTS.md` for the rules AI coding assistants must follow in this repo.
