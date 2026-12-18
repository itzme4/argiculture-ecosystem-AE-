# AI Rules - Agriculture Ecosystem MVP

(Also copy this file to `.cursorrules` / `CLAUDE.md` if your tool needs that name.)

## Project mode
- This is a **static demo MVP**. All data comes from `src/lib/static-data.ts`.
- Do NOT add login, sign-up, onboarding, database, Supabase, API routes, auth middleware, or any server calls.
- Do NOT integrate any AI/LLM service. The AI assistant shows pre-written answers (`ASSISTANT_QA`).
- Do NOT add paid/third-party keys or `.env` secrets.

## Token-saving rules
- Do NOT read the whole codebase. Open only the files needed for the task.
- Use `grep` to find the right file first. Edit with small, targeted changes. Do not rewrite whole files unless asked.
- Do not re-print unchanged files in your answers.

## Where things are
- Data (farms, jobs, equipment, posts, prices, weather): `src/lib/static-data.ts`
- Farm state (in-memory): `src/hooks/useFarms.ts`
- Demo user: `DEMO_USER` in `static-data.ts` (`src/stores/authStore.ts` always uses it)
- Pages: `src/app/(app)/<feature>/page.tsx`; landing page `src/app/page.tsx`
- 2D aerial farm view: `src/components/farms/FarmAerial.tsx` (the old 3D farm page redirects to `/farms/aerial`)
- Dashboard news: `src/lib/news-data.ts`
- Pictures: `public/images/...` (equipment pictures are referenced by the `image` field)

## Code rules
- Keep the existing look (Tailwind classes, `card-ae`, `btn-*`, Telugu/English/Hindi labels).
- Before finishing run `npm run type-check` and `npm run build`.
- Navbar on the landing page has **Demo** (opens `/dashboard`) and **Get Access** (opens the Google Form set in `src/lib/access-form.ts`, else the in-app `/get-access` form). Keep both.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
