// Onboarding journey: 4 modules with short quizzes. Questions are built from
// lib/brand-data.js, so quiz answers always match the verified brand data.
// Shared by the server (agent tools, widget payloads) and the browser (quiz UI).
import {
  BRAND_COLORS,
  PRODUCT_TERMS,
  LOGO_GUIDELINES,
  APPROVAL_WORKFLOW_STEPS,
} from "./brand-data";

export const MODULES = [
  { id: "colors", title: "Color Palette & HEX", topic: "official color palette and contrast" },
  { id: "logo", title: "Logo Rules", topic: "clearspace, variants, and logo don'ts" },
  { id: "products", title: "Client & Product Lines", topic: "official naming for NB, ST, LC, KC, KL" },
  { id: "approval", title: "Content Approval Flow", topic: "5 approval steps and PIC contacts" },
];

export const MODULE_IDS = MODULES.map((m) => m.id);
export const PROGRESS_STATUSES = ["not_started", "in_progress", "done"];
// Correct answers needed to pass a module quiz.
export const PASS_SCORE = 2;

const byTag = (tag) => BRAND_COLORS.find((c) => c.tag === tag);
const product = (code) => PRODUCT_TERMS.find((p) => p.code === code);
const step = (n) => APPROVAL_WORKFLOW_STEPS.find((s) => s.step === n);

// choices[answer] is the correct one; the UI shuffles nothing, so keep the
// correct answer in different positions across questions.
function buildQuizzes() {
  const primary = byTag("Primary");
  const accent = byTag("Accent");
  const nbColor = byTag("NB Client Line");
  return {
    colors: [
      {
        q: `What is the official HEX code for ${primary.name}?`,
        choices: ["#1E90FF", primary.hex, "#0A66C2", "#00A3E0"],
        answer: 1,
        explanation: `${primary.name} is ${primary.hex}. ${primary.description}`,
      },
      {
        q: `Which text color works best on ${accent.name} (${accent.hex})?`,
        choices: ["Black or Karsa Dark Grey (#52565E)", "White", "Nusa Coral (#F85A40)", "Light yellow"],
        answer: 0,
        explanation: accent.contrastNotes,
      },
      {
        q: "Which official Karsa Studio color belongs to NusaBrew (NB)?",
        choices: ["Sora Cyan (#0CB9C1)", "Karsa Off-White (#F3F4F7)", "Karsa Yellow (#FFC845)", `${nbColor.name} (${nbColor.hex})`],
        answer: 3,
        explanation: nbColor.description,
      },
    ],
    logo: [
      {
        q: "What is the minimum clearspace required around the Karsa Wordmark?",
        choices: ["Any space that looks neat", "2 cm on all sides", LOGO_GUIDELINES.clearspaceRatio, "Half the logo height"],
        answer: 2,
        explanation: LOGO_GUIDELINES.dos[0],
      },
      {
        q: "Which Karsa Monogram variant should be used on a dark or photo background?",
        choices: ["Solid White", "Karsa Blue", "Dark Grey", "Blue-purple gradient"],
        answer: 0,
        explanation: LOGO_GUIDELINES.dos[2],
      },
      {
        q: "What should you do when resizing the logo in Figma or Canva?",
        choices: ["Drag one edge until it fits", "Hold Shift to preserve proportions", "Add a drop shadow", "Separate the icon from the wordmark"],
        answer: 1,
        explanation: LOGO_GUIDELINES.dos[3],
      },
    ],
    products: [
      {
        q: "What is the official spelling for the B2B SaaS client line (ST)?",
        choices: ["Sora Tech", "Soratech", product("ST").name, "Sora-Tech"],
        answer: 2,
        explanation: product("ST").rule,
      },
      {
        q: "What is the official abbreviation for LokaCraft?",
        choices: [product("LC").code, "LK", "LKC", "KS"],
        answer: 0,
        explanation: product("LC").rule,
      },
      {
        q: "How should you write NusaBrew on its first mention in a caption?",
        choices: ["NB Coffee", "Nusa Brew", "Karsa Coffee", product("NB").officialNaming],
        answer: 3,
        explanation: `${product("NB").rule} Write: ${product("NB").officialNaming}.`,
      },
    ],
    approval: [
      {
        q: "What is the first step in the content approval workflow?",
        choices: [step(3).title, step(1).title, step(5).title, step(4).title],
        answer: 1,
        explanation: `${step(1).title}: ${step(1).description}`,
      },
      {
        q: "Who handles Team Leader Filtering?",
        choices: [step(5).role, step(4).role, step(3).role, step(1).role],
        answer: 2,
        explanation: `${step(3).title}: ${step(3).description}`,
      },
      {
        q: "Who gives final sign-off before content is published?",
        choices: [step(5).role, step(2).role, step(4).role, step(3).role],
        answer: 0,
        explanation: `${step(5).title}: ${step(5).description}`,
      },
    ],
  };
}

let quizzes = null;

export function getQuiz(moduleId) {
  quizzes ??= buildQuizzes();
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return null;
  return { module: mod, questions: quizzes[moduleId], passScore: PASS_SCORE };
}

// Cleans the progress map the browser sends: known modules and statuses only.
export function sanitizeProgress(raw) {
  const out = {};
  for (const id of MODULE_IDS) {
    const status = raw && typeof raw === "object" ? raw[id] : undefined;
    out[id] = PROGRESS_STATUSES.includes(status) ? status : "not_started";
  }
  return out;
}

export function summarizeProgress(progress) {
  const p = sanitizeProgress(progress);
  const done = MODULE_IDS.filter((id) => p[id] === "done").length;
  const next = MODULES.find((m) => p[m.id] !== "done") || null;
  return {
    modules: MODULES.map((m) => ({ id: m.id, title: m.title, topic: m.topic, status: p[m.id] })),
    completed: done,
    total: MODULES.length,
    percent: Math.round((done / MODULES.length) * 100),
    nextModule: next ? { id: next.id, title: next.title } : null,
  };
}
