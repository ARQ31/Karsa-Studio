# Minerva by Karsa Studio

**AI Brand Governance & Creative Ops Agent** built for Tech League 2026 (GDG on Campus IPB University) — *Agentic Era: Human-AI Collaboration in the Digital Economy*.

- **Live Deployment:** `https://<your-competition-deployment>.vercel.app` (update after deploy)
- **Demo Video:** `https://youtu.be/<your-one-take-video>` (update after recording)
- **Sandbox Telegram Bot:** `@KarsaMinervaDemoBot` (update after webhook setup)
- **Brand Scenario:** **Karsa Studio** (`karsastudio.id`) — a 100% synthetic creative agency managing *NusaBrew (NB)*, *SoraTech (ST)*, *LokaCraft (LC)*, *Karsa Core (KC)*, and *Karsa Lab (KL)*. Zero real personal or third-party private data is stored or shipped in this repository.

---

## Key Features

- **Multi-Step Tool-Calling Agent (`lib/agent/run-agent.js`):** Autonomous loop invoking hybrid RAG (`search_guidelines`), deterministic WCAG contrast checking (`check_contrast`), copy linting (`lint_copy`), structured content briefs (`get_content_brief`), draft validation (`save_draft`), interactive widgets (`show_widget`), and live Google Drive inspection (`list_drive_folder`).
- **Multimodal Design Audit (`review_design`):** Analyzes uploaded PNG/JPG/WebP designs against the Karsa Brand Handbook 2026 palette, logo clearspace rules, typography (Lato / Raleway / Caveat), OCR copy errors, and Team Leader-approved Guided Learning notes.
- **Three Explicit Human-in-the-Loop (HITL) Gates:**
  1. **Guided Learning Agent (`/admin`):** When a signed-in user corrects Minerva in chat, the agent invokes `record_correction` to enqueue the rule under *Pending Review*. Rules never auto-apply — a human Admin/Team Leader must approve or reject them first.
  2. **Signed Action Execution (`AgentActionWidget`):** State-mutating actions (`create_cta`, `nudge_cta`, `toggle_my_cta`, `create_raw_material`) return HMAC-signed preview cards requiring explicit human confirmation and single-use replay-protected execution.
  3. **Team Leader Creative Ops Approval (`/cta` & `/mentor`):** Minerva automates pre-review QA and Drive checks while final campaign approval stays with the human Team Leader.
- **Live Sandbox Integrations & Integration Activity Log:** Real Telegram, Gmail, Google Calendar, Google Docs, and Google Drive sandbox integrations backed by a judge-visible `Integration Activity Log` panel in `/admin` and `/mentor`.
- **Env-Gated Judge Demo Mode (`DEMO_AUTH_ENABLED=true`):** Zero-friction role switcher for judges alongside guest chat and Brand Kit access.

---

## Tech Stack

| Layer | Technology / Version |
| :--- | :--- |
| Framework | Next.js `^15.2.0` (App Router, Turbopack dev) |
| UI Library | React `^19.0.0`, `@phosphor-icons/react` `^2.1.10` |
| Database & Vector Store | Supabase Postgres + `pgvector` (HNSW + hybrid FTS) |
| PDF & Canvas Processing | `unpdf` `^2.2.1`, `@napi-rs/canvas` `^1.2.0` |
| Testing | Vitest `^4.1.12` (33 test files, unit + route + SSR + static security guards) |
| Hosting & Serverless | Vercel (60s streaming routes, cron endpoints) |
| External APIs | OpenAI-compatible Text & Vision LLM, Telegram Bot API, Gmail API, Google Calendar API, Google Docs & Drive API |

---

## System Prerequisites

- **Node.js** 20+ and **npm**
- **Supabase** project with Data API and `pgvector` enabled
- **OpenAI-compatible LLM & Embedding API key** (plus optional separate Vision provider for `review_design`)
- Optional sandbox credentials for Telegram Bot API and Google Workspace (Drive / Gmail / Calendar / Docs)

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values (never commit `.env.local`):

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `AGENT_LLM_BASE_URL`, `AGENT_LLM_API_KEY`, `AGENT_MODEL` | Yes (for live LLM) | Primary tool-calling text model (falls back to built-in brand engine if unset). |
| `AGENT_VISION_BASE_URL`, `AGENT_VISION_API_KEY`, `AGENT_VISION_MODEL`, `AGENT_VISION_API` | Optional | Dedicated vision provider for `review_design`. |
| `KB_EMBED_BASE_URL`, `KB_EMBED_API_KEY`, `KB_EMBED_MODEL` | For RAG | Embedding endpoint (`gemini/gemini-embedding-001`, 768 dims). |
| `RETRIEVER` | Optional | `supabase` (pgvector + FTS), `astra`, or `local` (default fallback). |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | For DB | Supabase project URL and server-only secret/service-role key. |
| `APP_URL`, `ADMIN_SESSION_SECRET` | For Auth | App origin and 32+ char HMAC session signing secret. |
| `DEMO_AUTH_ENABLED` | Competition demo | Set `true` ONLY on demo deployments to enable judge demo sign-in buttons. |
| `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `ADMIN_EMAILS`, `MENTOR_EMAILS` | Optional (OAuth) | Google Sign-In and role allowlists. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`, `DRIVE_FOLDER_ID`, `CTA_DRIVE_ROOT_ID` | Optional (Drive) | Read-only Drive Brand Assets browser and CTA submission tracking. |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME`, `TELEGRAM_WEBHOOK_SECRET`, `CRON_SECRET` | Optional (Telegram) | Telegram bot chat, reminders, and cron protection. |
| `GMAIL_REFRESH_TOKEN`, `GMAIL_SENDER_EMAIL`, `GCAL_ENABLED`, `GDOCS_ENABLED`, `GDOCS_FOLDER_ID` | Optional (Workspace) | Sandbox Gmail notifications, Calendar deadlines, and Google Docs Raw Material generation. |
| `SHARED_STATE` | Optional | `supabase` (recommended in production) or `memory`. |

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Apply Supabase schemas** in SQL Editor (in order):
   1. `supabase/schema.sql`
   2. `supabase/schema-kb.sql`
   3. `supabase/schema-kb-upload.sql`
   4. `supabase/schema-cta.sql`
   5. `supabase/schema-learning.sql`
   6. `supabase/schema-shared-state.sql`
   7. `supabase/schema-telegram-chat.sql`
   8. `supabase/schema-integration-log.sql`
3. **Generate demo assets & seed synthetic data:**
   ```bash
   node scripts/generate-demo-assets.mjs
   node --env-file=.env.local scripts/seed-dummy.mjs
   ```
4. **Ingest the sample handbook PDF into pgvector** (optional if using local retriever):
   ```bash
   node --env-file=.env.local scripts/ingest-knowledge.mjs demo-assets/karsa-brand-handbook.pdf
   ```
5. **Run locally:**
   ```bash
   npm run dev
   ```
6. **Verify tests & production build:**
   ```bash
   npm test
   npm run build
   ```

---

## Usage Example

1. **Multimodal Design Review:** Open `/` and upload `demo-assets/sample-off-brand.png` with *"Review this NusaBrew cover design."* Minerva calls `review_design`, checks palette/logo/contrast/typography, lints OCR text (`Nusa Brew`, `bit.ly`, `KS`), and returns a structured checklist widget with top fixes.
2. **Guided Learning HITL Loop:** Sign in as *Creative Member (Demo)*, ask a follow-up brand rule correction (e.g., *"For NusaBrew Q1 we switched headlines to Lato Bold"*). Minerva calls `record_correction` to enqueue the item. Switch to *Team Leader & Admin (Demo)*, visit `/admin`, inspect **Guided Learning Agent**, and approve or reject the rule.
3. **Creative Ops & Live Sandbox Outbox:** Open `/mentor` to view seeded CTAs, review deliverables, and inspect the **Integration Activity Log** showing Telegram, Gmail, Google Calendar, Google Docs, and Google Drive executions.

---

## Demo Credentials

When `DEMO_AUTH_ENABLED=true` is enabled on the competition deployment, judges can sign in using one-click demo buttons in the Sign-In menu or with these synthetic credentials:

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| Creative Member (Demo) | `member.demo@karsastudio.id` | `demo-member-2026` | Chat, Design Review, Guided Learning capture, `/cta` |
| Team Leader & Admin (Demo) | `lead.demo@karsastudio.id` | `demo-lead-2026` | Full access including `/admin` and `/mentor` |

Guest visitors (no login required) can immediately use chat, Brand Kit (`/brand-kit`), WCAG contrast checking, copy linting, and Privacy Policy (`/privacy`).

---

## License & Acknowledgments

- **License:** [MIT License](./LICENSE)
- **Open-Source Libraries:** Next.js, React, Phosphor Icons, `unpdf`, `@napi-rs/canvas`, Vitest, Supabase Postgres & `pgvector`.
- **Prior Work & AI Transparency (Tech League 2026):** This public repository is a clean-room, synthetic-data edition (Karsa Studio) adapted from an earlier internal brand-assistant prototype that has never won any competition. Agentic enhancements developed during the competition window (7 Dec 2026 – 6 Jan 2027) include role-gated LLM `record_correction` capture, Guided Learning injection into `review_design`, dedicated Vision provider isolation, env-gated Demo Auth, and the live sandbox `Integration Activity Log`. AI coding assistants were used during development, debugging, refactoring, and documentation under team review.
