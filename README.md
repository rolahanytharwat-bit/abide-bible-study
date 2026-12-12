# ABIDE

**Stay Rooted. Grow in Christ.**
*Know Him. Remain in Him. Bear Fruit.* — rooted in John 15:4–5

ABIDE is a private, local-first Bible study and spiritual-growth web app. It brings Scripture reading, flexible plans, inductive study, quiet time, journalling, prayer, word studies, a curated library, courses, and teaching preparation into one calm, installable PWA — in English and Arabic.

---

## Highlights

- **Scripture reader** — full World English Bible (WEB) and Smith–Van Dyke Arabic (SVD), public domain, offline-cached; parallel reading, highlights, bookmarks, verse notes, font sizing.
- **Flexible reading plans** — the Gospel of Luke is seeded by default, with a recommended sequence, custom books/chapters, adjustable pace (daily, weekdays, or chosen days), pause/resume, and non-guilt progress.
- **Guided Luke studies** — 39 studies from Luke 1:1–4 through the resurrection, built on the inductive method: Observation → Interpretation → Application → Theological reflection.
- **Personal study workspace** — passage metadata, structured notes, tags, export to Markdown, print/PDF, and an optional AI review link.
- **Quiet time & SOAP** — selectable 5/10/20/30-minute structures, a gentle timer, reflection, prayer, application, gratitude, and a private history.
- **Journal & prayer journal** — private entries by kind, linked passages, tags, search, prayer updates, answered-prayer notes, and reopen.
- **Greek & Hebrew word studies** — lexical notes with Strong's numbers, context caveats, verified source links, and personal notes.
- **Library & academy** — curated Arabic and English resources linking only to official providers; nine original courses with objectives, reflection, review questions, and progress.
- **Ministry studio** — teaching plans with one central objective, ordered outline sections, questions, applications, cross-references, and print/PDF.
- **Smart search** — personal records, the whole Bible (offline after first load), library, words, and courses — plus a ⌘K / Ctrl+K palette.
- **Growth & progress** — chapters, books, studies, journal, prayer, lessons, plan progress, monthly rhythm, milestones, and a deliberate reminder that none of it measures your worth.
- **PWA & themes** — installable, light/dark/system themes, reduced-motion support, responsive from phone to desktop, full RTL Arabic.
- **Privacy by default** — everything is stored locally under your user key. No account, analytics, tracking, or public sharing. Export/import JSON whenever you want.

---

## Quick start

Requirements: Node.js 20+ (developed on Node 26) and npm.

```bash
npm install
npm run fetch:bible   # downloads WEB + SVD into public/bible/ (already included here)
npm run dev           # Vite on :5173 and the API on :8787
```

Open <http://localhost:5173>.

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Run the web app and API server together. |
| `npm run dev:web` | Vite only (the assistant reports the API as offline). |
| `npm run dev:api` | Express API only. |
| `npm run build` | Type-check and build to `dist/`. |
| `npm run preview` | Preview the production build. |
| `npm run serve` | Serve `dist/` and the API from Express. |
| `npm run typecheck` | TypeScript project check. |
| `npm run fetch:bible` | Re-download the public-domain Bible JSON. |

> On Windows PowerShell, if script execution is disabled, use `npm.cmd` and `npx.cmd`.

---

## The study assistant (server-side AI)

The assistant is **optional**. Everything else works without a key. It is deliberately conservative: the server applies a strict system prompt that requires Scripture first, forbids invented facts and lexical claims, distinguishes text from inference and from disputed theology, presents differing evangelical views fairly, and forbids any claim of divine revelation.

1. Copy `.env.example` to `.env`.
2. Set `AI_API_KEY` (any OpenAI-compatible provider). Optionally set `AI_BASE_URL` and `AI_MODEL`.
3. Restart `npm run dev`.
4. `/api/health` reports whether the assistant is configured — it never returns the key.

```
AI_API_KEY=sk-...
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
PORT=8787
```

**Security notes**

- The key is read only by `server/index.mjs`; it is never bundled or sent to the browser.
- Requests are validated (role allow-list, length limits) and rate-limited in memory per IP (8 requests/minute).
- Upstream failures and timeouts are logged without the key; the client receives a generic error.
- The assistant is a study aid, not a pastor or a source of revelation. The UI says so and prompts users to verify every claim.

---

## Privacy and data

- All user data lives in `localStorage` under `abide.v1.*`, scoped to a locally generated user id.
- Bible text is cached in IndexedDB (`abide-bible`) after the first load.
- Nothing is transmitted except the text you explicitly send to the optional AI endpoint.
- Settings → Privacy & data lets you export a complete JSON backup, import it, or delete everything from the device.
- Cloud sync is **not configured** in this build; the UI says so rather than pretending.

### Optional Supabase schema

`supabase/schema.sql` contains a complete, RLS-protected schema (`profiles`, `user_settings`, `user_data`) that mirrors the local collections. It is documentation-ready, not wired to the client. Run it in the Supabase SQL editor only if you choose to add sync later. Every policy restricts access to `auth.uid()`, and no anonymous access is granted.

---

## Scripture and content

- **World English Bible (WEB)** — public domain.
- **Smith–Van Dyke Arabic (SVD)** — public domain (1865).
- Text files are fetched by `scripts/fetch-bible.mjs` from the `midvash/bible-data` dataset and stored as `public/bible/web.json` and `public/bible/svd.json`.

ABIDE does **not** reproduce copyrighted Bible translations, commentaries, or course curricula. Library cards link to official publishers and providers. Course lessons and guided studies are original summaries written for this project. Lexical references point to Blue Letter Bible and STEPBible; users should verify claims in standard lexicons.

---

## Project structure

```
src/
  components/      Layout, logo, search palette, onboarding, UI primitives
  content/         Luke guided studies, word studies, library, academy, prompts
  data/            Canonical book metadata
  lib/             App context, storage, plans, Bible loader, i18n, types, utils
  pages/           One component per route
server/index.mjs   Express API: health, assistant, static production build
supabase/          Optional RLS schema
scripts/           Bible fetch and icon generation
public/            Icons, manifest assets, Bible JSON
```

Routes: `/` dashboard · `/read` · `/plans` · `/study` and `/study/guide/:id` · `/quiet` · `/journal` · `/prayer` · `/library` · `/words` · `/academy` · `/ministry` · `/assistant` · `/progress` · `/search` · `/settings`.

---

## Design and accessibility

- Warm ivory, forest, sage, and gold; Fraunces for display, Inter for UI, Amiri/Noto Sans Arabic for Arabic.
- Light, dark, and system themes; full RTL layout; keyboard focus rings; semantic landmarks; ARIA labels on icon-only controls.
- Reduced-motion support, responsive typography, safe-area padding for installed PWAs, and print styles for studies and teaching plans.
- The app avoids scores, streaks that punish rest, and guilt-driven notifications.

---

## Manual test checklist

- [ ] Fresh visit shows onboarding; skip and re-enter both work.
- [ ] Dashboard reflects plan, quiet time, studies, journal, prayer, and learning.
- [ ] Reader loads WEB and SVD, parallel mode, selection, highlight, bookmark, note, copy, mark-read.
- [ ] Plan pause/resume/adjust/create/delete and chapter toggles update progress.
- [ ] Guided Luke study opens, saves reflection, and appears in My Studies.
- [ ] Study workspace saves all four sections, exports Markdown, prints.
- [ ] Quiet timer, segments, save, and history work.
- [ ] Journal create/edit/delete/search; prayer create/update/answer/reopen.
- [ ] Library filters and saved resources; word notes persist.
- [ ] Course lesson notes/answers save, completion advances.
- [ ] Teaching plan creates, reorders sections, saves, prints.
- [ ] Assistant shows “not configured” without a key; with a key it answers and rate-limits.
- [ ] Search finds personal records and Scripture; ⌘K palette works.
- [ ] Settings export/import/reset, theme, language, translation, font size.
- [ ] PWA installs; offline reading works after first load; Arabic RTL and dark mode hold across routes.

---

## Licence and credits

Application code and original written content © the ABIDE project. Scripture texts are public domain. Linked resources remain the property of their providers. Icon and vine mark generated for this project.
