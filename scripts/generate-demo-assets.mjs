// Generates synthetic demo assets for Minerva (Karsa Studio Competition Edition):
// - demo-assets/karsa-brand-handbook.pdf  (multi-page PDF with real selectable text)
// - demo-assets/sample-on-brand.png       (1080x1080 compliant NusaBrew design)
// - demo-assets/sample-off-brand.png      (1080x1080 intentionally non-compliant design)
// Run: node scripts/generate-demo-assets.mjs
import fs from "node:fs";
import path from "node:path";
import { createCanvas } from "@napi-rs/canvas";

const OUT_DIR = path.join(process.cwd(), "demo-assets");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Minimal pure-Node PDF writer with real Helvetica selectable text (zero extra deps).
function pdfEscape(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildTextPdf(pages) {
  // Objects: 1=Catalog, 2=Pages, 3=Font(Regular), 4=Font(Bold), then per page: Page + Content stream
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObj(""); // placeholder 1
  const pagesId = addObj(""); // placeholder 2
  const fontRegId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  const pageIds = [];
  for (const page of pages) {
    const lines = ["BT", "/F2 18 Tf", "50 755 Td", `(${pdfEscape(page.title)}) Tj`, "/F1 10.5 Tf", "0 -26 Td"];
    for (const row of page.lines) {
      if (row.startsWith("## ")) {
        lines.push("/F2 12 Tf", "0 -10 Td", `(${pdfEscape(row.slice(3))}) Tj`, "/F1 10.5 Tf", "0 -17 Td");
      } else if (row === "") {
        lines.push("0 -10 Td");
      } else {
        lines.push(`(${pdfEscape(row)}) Tj`, "0 -15 Td");
      }
    }
    lines.push("ET");
    const streamData = lines.join("\n");
    const contentId = addObj(
      `<< /Length ${Buffer.byteLength(streamData, "utf8")} >>\nstream\n${streamData}\nendstream`
    );
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] ` +
        `/Resources << /Font << /F1 ${fontRegId} 0 R /F2 ${fontBoldId} 0 R >> >> ` +
        `/Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(pdf, "utf8");
}

const handbookPages = [
  {
    title: "Karsa Brand Handbook 2026 - Page 1: Identity & Color Palette",
    lines: [
      "Agency: Karsa Studio (karsastudio.id) | Official Hashtag: #KarsaStudio",
      "Shortlink Domain: s.karsastudio.id (never use bit.ly or third-party shorteners).",
      "",
      "## Official 10-Color Palette",
      "- Karsa Blue: #037EF3 (RGB 3, 126, 243) - Primary agency identity & Karsa Core (KC).",
      "- Nusa Coral: #F85A40 (RGB 248, 90, 64) - NusaBrew (NB) coffee & beverage client line.",
      "- Sora Cyan: #0CB9C1 (RGB 12, 185, 193) - SoraTech (ST) B2B SaaS client line.",
      "- Loka Orange: #F48924 (RGB 244, 137, 36) - LokaCraft (LC) artisan homeware client line.",
      "- Karsa Yellow: #FFC845 (RGB 255, 200, 69) - Accent highlight; use Black text (13.6:1 AAA).",
      "- Karsa Green: #00C16E (RGB 0, 193, 110) - Growth metrics and positive cues.",
      "- Karsa Purple: #7552CC (RGB 117, 82, 204) - Secondary dimensional campaign accent.",
      "- Karsa Dark Grey: #52565E (RGB 82, 86, 94) - Body copy and dark containers (7.4:1 with White).",
      "- Karsa Light Grey: #CACCD1 (RGB 202, 204, 209) - Dividers, borders, and subtle chrome.",
      "- Karsa Off-White: #F3F4F7 (RGB 243, 244, 247) - Clean card and document surface.",
      "",
      "## Official Campaign Gradients",
      "- NusaBrew Seasonal: #F75940 to #CC4125",
      "- SoraTech Launch: #0CB9C1 to #037EF3",
      "- LokaCraft Heritage: #EE8421 to #BF6612",
      "- Karsa Impact Lab: #037EF3 to #52565E",
      "- Karsa Spotlight (Karsa Lab KL): #FFC602 to #FFAB40",
      "",
      "## Typography & Contrast Rules",
      "- Primary font: Lato (Lato Light for sub-messages and supporting copy).",
      "- Headline font: Raleway (for campaign titles and client line headers).",
      "- Optional accent font: Caveat (max 1 secondary accent font per design).",
      "- Minimum contrast: WCAG 2.1 AA (4.5:1 normal text, 3.0:1 large bold text).",
      "- Never place white text on Karsa Yellow (#FFC845) (1.5:1 Fail).",
    ],
  },
  {
    title: "Karsa Brand Handbook 2026 - Page 2: Logos & Client Naming",
    lines: [
      "## Karsa Wordmark & Karsa Monogram Rules",
      "- Karsa Wordmark clearspace: 1/7 Wordmark Length (left/right) and 1 Wordmark Width (top/bottom).",
      "- Karsa Wordmark orientation: horizontal only; 4 variants (Blue, White, Black, Blue-White).",
      "- Karsa Monogram clearspace: 1/3 Length (left/right) and 1/4 Width (top/bottom).",
      "- Karsa Monogram colors: white or Karsa Blue on flat backgrounds only.",
      "- Strictly forbidden: stretching, rotating, drop shadows, opacity below 100%, busy backgrounds,",
      "  recoloring outside official variants, or placing badges inside clearspace.",
      "",
      "## Client & Product Line Naming Standards",
      "- NusaBrew (NB): Always one word, capital N and B. Never 'Nusa Brew' or 'NB Coffee'.",
      "  Endorse visuals with the 'by Karsa Studio' lockup.",
      "- SoraTech (ST): Always one word, capital S and T. Never 'Sora Tech' or 'ST SaaS'.",
      "  Endorse visuals with the 'by Karsa Studio' lockup.",
      "- LokaCraft (LC): Always one word, capital L and C. Never 'Loka Craft'.",
      "  Endorse visuals with the 'by Karsa Studio' lockup.",
      "- Karsa Core (KC): Agency corporate identity, recruitment, and announcements.",
      "  Always write 'Karsa Studio' in Title Case. Never abbreviate as 'KS'.",
      "- Karsa Lab (KL): Standalone creative R&D and workshop initiative.",
      "  Omit the 'by Karsa Studio' endorsement lockup; use Karsa Spotlight gradient (#FFC602 to #FFAB40).",
      "",
      "## First-Mention & Social Limits",
      "- On first mention in copy, write the full name plus abbreviation, e.g., 'NusaBrew (NB)'.",
      "- Instagram caption limit: 2,200 characters, max 30 hashtags, always include #KarsaStudio.",
      "- Use s.karsastudio.id shortlinks only; never include personal phone numbers or bit.ly links.",
    ],
  },
  {
    title: "Karsa Creative Ops Playbook 2026 - Page 3: Approval Workflow",
    lines: [
      "## 5-Step Content Approval Workflow",
      "1. Drafting & Visual Layout (Creative Member): Build layout in Figma/Canva using official",
      "   palette, clearspace rules, and Lato/Raleway fonts.",
      "2. Peer Review & Brand Hygiene (Fellow Designer / Copywriter): Verify spelling, client naming",
      "   (NB, ST, LC, KC, KL), no personal contacts, and official s.karsastudio.id links.",
      "3. Team Leader Filtering (Team Leader Brand Management): Internal compliance check against",
      "   Karsa Brand Handbook 2026 and client playbooks.",
      "4. Brand Quality Audit (Brand QA Reviewer, Mon-Sat 09:00-18:00 WIB): Final WCAG contrast,",
      "   Minerva Design Review check, endorsement lockup, and caption hygiene verification.",
      "5. Final Sign-off & Publishing (Creative Director): Final approval, scheduling, and archiving.",
      "",
      "## Tone of Voice",
      "- Crisp & Modern: Clear, direct creative direction without unnecessary jargon.",
      "- Empowering & Approachable: Collaborative tone for creators and growing digital brands.",
      "- Action-Oriented: Close every post with a clear CTA and verified s.karsastudio.id link.",
      "",
      "## Human-in-the-Loop Governance (Minerva)",
      "- Corrections submitted in chat are queued in Guided Learning Agent for human approval.",
      "- No learned rule becomes active until reviewed and approved by a Team Leader / Admin.",
      "- Workspace actions (create CTA, nudge member, create Google Docs brief) always require",
      "  explicit human confirmation before executing.",
    ],
  },
];

// 1. Write PDF handbook
const pdfPath = path.join(OUT_DIR, "karsa-brand-handbook.pdf");
const pdfBuf = buildTextPdf(handbookPages);
fs.writeFileSync(pdfPath, pdfBuf);
console.log(`Generated ${pdfPath} (${pdfBuf.length} bytes)`);

// 2. Write sample-on-brand.png (1080x1080 compliant Karsa Core / NusaBrew carousel cover)
{
  const c = createCanvas(1080, 1080);
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#037EF3";
  ctx.fillRect(0, 0, 1080, 1080);

  // Clean subtle geometric accent band in official palette
  ctx.fillStyle = "#0B5394";
  ctx.fillRect(0, 900, 1080, 180);

  ctx.fillStyle = "#FFC845";
  ctx.fillRect(96, 250, 96, 12);

  // Wordmark with generous clearspace in top-left
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 38px sans-serif";
  ctx.fillText("KARSA STUDIO", 96, 120);

  // Headline
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 84px sans-serif";
  ctx.fillText("Brand Clarity", 96, 390);
  ctx.fillText("Ships Faster.", 96, 490);

  // Sub-message (high contrast white on Karsa Blue / dark card)
  ctx.fillStyle = "#F3F4F7";
  ctx.font = "400 36px sans-serif";
  ctx.fillText("NusaBrew (NB) Q1 Campaign Guide", 96, 590);
  ctx.fillText("Built with official Karsa palette & WCAG checks.", 96, 646);

  // High-contrast CTA pill (Black text on Karsa Yellow #FFC845 = 13.6:1 AAA)
  ctx.fillStyle = "#FFC845";
  ctx.fillRect(96, 730, 390, 76);
  ctx.fillStyle = "#000000";
  ctx.font = "700 30px sans-serif";
  ctx.fillText("s.karsastudio.id/nb-q1", 128, 779);

  // Footer
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 28px sans-serif";
  ctx.fillText("#KarsaStudio  |  by Karsa Studio", 96, 998);

  const out = path.join(OUT_DIR, "sample-on-brand.png");
  fs.writeFileSync(out, c.toBuffer("image/png"));
  console.log(`Generated ${out}`);
}

// 3. Write sample-off-brand.png (1080x1080 intentionally violates palette, contrast, logo rotation, naming & link rules)
{
  const c = createCanvas(1080, 1080);
  const ctx = c.getContext("2d");

  // Off-brand neon clash background
  ctx.fillStyle = "#FF00FF";
  ctx.fillRect(0, 0, 1080, 1080);
  ctx.fillStyle = "#00FF00";
  ctx.fillRect(0, 560, 1080, 520);

  // Rotated & squished logo violating clearspace at extreme corner
  ctx.save();
  ctx.translate(45, 58);
  ctx.rotate(-0.22);
  ctx.scale(1.65, 0.65);
  ctx.fillStyle = "#FF0000";
  ctx.font = "900 40px serif";
  ctx.fillText("karsa studio", 0, 0);
  ctx.restore();

  // Low-contrast pale yellow text on bright neon green/white box
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(70, 180, 940, 260);
  ctx.fillStyle = "#FFF275";
  ctx.font = "700 68px serif";
  ctx.fillText("Nusa Brew Promo!!", 105, 290);
  ctx.fillStyle = "#FFFF99";
  ctx.font = "400 36px serif";
  ctx.fillText("Join KS now at bit.ly/free-coffee", 105, 370);

  // Cluttered off-brand copy
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 46px serif";
  ctx.fillText("DISC 90% OFF TODAY", 100, 720);
  ctx.fillStyle = "#FFFF00";
  ctx.font = "400 32px serif";
  ctx.fillText("DM WA 0812-0000-0000 for fast order", 100, 800);

  const out = path.join(OUT_DIR, "sample-off-brand.png");
  fs.writeFileSync(out, c.toBuffer("image/png"));
  console.log(`Generated ${out}`);
}
