// Idempotent dummy data seed script for Karsa Studio (Tech League 2026 Demo).
// Run: node --env-file=.env.local scripts/seed-dummy.mjs
const env = process.env;
if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
}

const BASE = `${env.SUPABASE_URL.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "")}/rest/v1`;
const KEY = env.SUPABASE_SERVICE_ROLE_KEY.trim();

async function sb(path, { method = "GET", body, prefer } = {}) {
  const res = await fetch(`${BASE}/${path}`, {
    method,
    headers: {
      apikey: KEY,
      ...(KEY.startsWith("sb_") ? {} : { Authorization: `Bearer ${KEY}` }),
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status} on ${path}: ${text.slice(0, 240)}`);
  return text ? JSON.parse(text) : null;
}

function deterministicUnitVec(seed) {
  const dims = 768;
  const v = new Array(dims);
  let sum = 0;
  for (let i = 0; i < dims; i++) {
    const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
    const val = (x - Math.floor(x)) * 2 - 1;
    v[i] = val;
    sum += val * val;
  }
  const norm = Math.sqrt(sum) || 1;
  return `[${v.map((x) => (x / norm).toFixed(6)).join(",")}]`;
}

async function main() {
  console.log("Seeding Karsa Studio demo data...");

  // 1. Feature settings ON for judge demo
  for (const [key, value] of [
    ["image_upload_enabled", true],
    ["self_learning_capture", true],
  ]) {
    await sb("app_settings?on_conflict=key", {
      method: "POST",
      prefer: "resolution=merge-duplicates",
      body: { key, value, updated_at: new Date().toISOString() },
    });
  }
  console.log("  [ok] app_settings (image_upload_enabled=true, self_learning_capture=true)");

  // 2. Synthetic team members
  const memberRows = [
    { email: "member.demo@karsastudio.id", name: "Raka Pratama", created_by: "lead.demo@karsastudio.id" },
    { email: "designer.demo@karsastudio.id", name: "Sinta Wulandari", created_by: "lead.demo@karsastudio.id" },
  ];
  await sb("newies?on_conflict=email", {
    method: "POST",
    prefer: "resolution=merge-duplicates",
    body: memberRows,
  });
  const allNewies = await sb("newies?select=id,email,name");
  const raka = allNewies.find((n) => n.email === "member.demo@karsastudio.id");
  const sinta = allNewies.find((n) => n.email === "designer.demo@karsastudio.id");
  console.log(`  [ok] newies (${allNewies.length} records)`);

  // 3. Synthetic CTAs (idempotent by title)
  const existingCtas = await sb("ctas?select=id,title");
  const byTitle = new Map(existingCtas.map((c) => [c.title, c.id]));
  const now = Date.now();
  const ctasToSeed = [
    {
      title: "NusaBrew Q1 Iced Matcha Carousel (5 Slides)",
      description: "Design 5-slide 4:5 Instagram carousel using Nusa Coral #F85A40, Lato/Raleway fonts, and s.karsastudio.id link.",
      link: "https://karsastudio.id/briefs/nusabrew-q1",
      due_at: new Date(now + 2 * 86_400_000).toISOString(),
      created_by: "lead.demo@karsastudio.id",
      assignees: [
        { newie: raka, status: "review", drive_status: "output_found" },
        { newie: sinta, status: "open", drive_status: "rawmat_only" },
      ],
    },
    {
      title: "SoraTech Product Launch Reels Cover & Caption",
      description: "Prepare 9:16 Reels cover with Sora Cyan #0CB9C1 accent and linted launch caption including #KarsaStudio.",
      link: "https://karsastudio.id/briefs/soratech-launch",
      due_at: new Date(now + 4 * 86_400_000).toISOString(),
      created_by: "lead.demo@karsastudio.id",
      assignees: [{ newie: raka, status: "open", drive_status: "no_files" }],
    },
  ];
  for (const item of ctasToSeed) {
    let ctaId = byTitle.get(item.title);
    if (!ctaId) {
      const [created] = await sb("ctas?select=id", {
        method: "POST",
        prefer: "return=representation",
        body: {
          title: item.title,
          description: item.description,
          link: item.link,
          due_at: item.due_at,
          created_by: item.created_by,
        },
      });
      ctaId = created.id;
    }
    for (const a of item.assignees) {
      if (!a.newie) continue;
      await sb("cta_assignments?on_conflict=cta_id,newie_id", {
        method: "POST",
        prefer: "resolution=ignore-duplicates",
        body: {
          cta_id: ctaId,
          newie_id: a.newie.id,
          status: a.status,
          drive_status: a.drive_status,
          review_at: a.status === "review" ? new Date().toISOString() : null,
        },
      });
    }
  }
  console.log("  [ok] ctas & cta_assignments");

  // 4. Guided Learning HITL demo queue (2 pending_review + 1 approved)
  const existingLessons = await sb("learned_lessons?select=lesson");
  const lessonSet = new Set(existingLessons.map((l) => l.lesson));
  const lessonsToSeed = [
    {
      lesson: "For NusaBrew (NB) seasonal posts in Q1 2027, use Lato Bold for headlines instead of Raleway to keep mobile feed legibility crisp.",
      topic: "Typography",
      status: "pending_review",
      support_count: 2,
      conflict_note: "Differs from Karsa Brand Handbook 2026 default (Raleway for campaign titles). Needs Team Leader decision.",
      examples: [{ question: "Font untuk headline carousel NusaBrew?", correction: "Q1 2027 NusaBrew headlines now use Lato Bold." }],
      seed: 1,
    },
    {
      lesson: "Always link SoraTech (ST) webinar sign-ups to s.karsastudio.id/st-webinar rather than generic bio links.",
      topic: "Copywriting",
      status: "pending_review",
      support_count: 1,
      conflict_note: null,
      examples: [{ question: "CTA link buat launch SoraTech?", correction: "Pakai s.karsastudio.id/st-webinar ya." }],
      seed: 2,
    },
    {
      lesson: "Karsa Lab (KL) workshop posters omit the 'by Karsa Studio' endorsement lockup and use the Karsa Spotlight gradient (#FFC602 to #FFAB40).",
      topic: "Logo Rules",
      status: "approved",
      support_count: 3,
      conflict_note: null,
      examples: [{ question: "Apakah Karsa Lab wajib pasang lockup by Karsa Studio?", correction: "Karsa Lab standalone badge, tanpa endorsement lockup." }],
      reviewed_at: new Date().toISOString(),
      seed: 3,
    },
  ];
  for (const l of lessonsToSeed) {
    if (lessonSet.has(l.lesson)) continue;
    await sb("learned_lessons", {
      method: "POST",
      body: {
        lesson: l.lesson,
        topic: l.topic,
        embedding: deterministicUnitVec(l.seed),
        status: l.status,
        support_count: l.support_count,
        conflict_note: l.conflict_note,
        examples: l.examples,
        reviewed_at: l.reviewed_at || null,
      },
    });
  }
  console.log("  [ok] learned_lessons (2 pending_review, 1 approved)");

  // 5. Integration Activity Log seed (if empty)
  const existingInt = await sb("integration_logs?select=id&limit=1");
  if (existingInt.length === 0) {
    await sb("integration_logs", {
      method: "POST",
      body: [
        {
          channel: "gdrive",
          action: "list_root",
          status: "synced",
          target: "Brand Assets",
          summary: "Listed 4 client folders (Karsa Core, NusaBrew, SoraTech, LokaCraft).",
          external_url: env.DRIVE_FOLDER_ID ? `https://drive.google.com/drive/folders/${env.DRIVE_FOLDER_ID}` : null,
        },
        {
          channel: "gcal",
          action: "event_create",
          status: "synced",
          target: "primary",
          summary: "Created calendar block: [CTA] NusaBrew Q1 Iced Matcha Carousel (5 Slides)",
          external_url: null,
        },
        {
          channel: "gmail",
          action: "cta_notify",
          status: "sent",
          target: "member.demo@karsastudio.id",
          summary: "[Minerva] New CTA assigned: NusaBrew Q1 Iced Matcha Carousel (5 Slides)",
          external_url: null,
        },
        {
          channel: "telegram",
          action: "cta_notify",
          status: "sent",
          target: env.TELEGRAM_BOT_USERNAME ? `@${env.TELEGRAM_BOT_USERNAME}` : "@KarsaMinervaDemoBot",
          summary: "Delivered interactive deadline reminder to linked demo member.",
          external_url: null,
        },
      ],
    });
  }
  console.log("  [ok] integration_logs");

  // 6. Chat analytics seed (if empty)
  const existingChats = await sb("chat_logs?select=id&limit=1");
  if (existingChats.length === 0) {
    const inserted = await sb("chat_logs?select=id", {
      method: "POST",
      prefer: "return=representation",
      body: [
        {
          question: "What is the official HEX color for NusaBrew?",
          answer: "NusaBrew (NB) uses Nusa Coral (#F85A40) with Black text (6.5:1 AA Pass).",
          source: "Karsa Brand Handbook 2026",
          tools: ["check_contrast"],
          widget: "COLOR_SWATCH_WIDGET",
          model: "demo-seed",
          latency_ms: 820,
          had_image: false,
        },
        {
          question: "Review this draft NusaBrew carousel cover",
          answer: "Detected NusaBrew (NB). Top fixes: fix contrast on Karsa Yellow, remove rotated wordmark, replace bit.ly link.",
          source: "Minerva Design Review (Karsa Brand Handbook 2026 + official palette)",
          tools: ["review_design"],
          widget: "DESIGN_REVIEW_WIDGET",
          model: "demo-seed",
          latency_ms: 1940,
          had_image: true,
        },
        {
          question: "Check contrast for white text on Karsa Yellow",
          answer: "White on Karsa Yellow (#FFC845) is 1.5:1 (WCAG Fail). Use Black (#000000, 13.6:1 AAA) instead.",
          source: "WCAG 2.1 Contrast Check (Minerva)",
          tools: ["check_contrast"],
          model: "demo-seed",
          latency_ms: 610,
          had_image: false,
        },
        {
          question: "For NusaBrew Q1 we switched headline font to Lato Bold",
          answer: "Thank you for the update. I have queued this correction for Team Leader review in Guided Learning.",
          source: "Karsa Brand Handbook 2026",
          tools: ["record_correction"],
          model: "demo-seed",
          latency_ms: 1120,
          had_image: false,
        },
      ],
    });
    if (inserted?.length >= 2) {
      await sb("feedback", {
        method: "POST",
        body: [
          { log_id: inserted[0].id, rating: 1, comment: "Clear HEX and WCAG ratio." },
          { log_id: inserted[1].id, rating: 1, comment: "Accurate design review checklist." },
        ],
      });
    }
  }
  console.log("  [ok] chat_logs & feedback");
  console.log("Done. Next step: run `node --env-file=.env.local scripts/ingest-knowledge.mjs` on demo-assets/karsa-brand-handbook.pdf.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
