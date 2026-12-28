// Brand copy linter for captions and drafts: client naming, Karsa Studio
// casing, shortlinks, and Instagram limits. Deterministic rules.
import { PRODUCT_TERMS } from "../../brand-data";

const IG_CAPTION_LIMIT = 2200;
const IG_HASHTAG_LIMIT = 30;

// [pattern, replacement or null (needs a human choice), message]
const NAMING_RULES = [
  [/\bNusa Brew\b/gi, "NusaBrew", "Write NusaBrew as one word with capital N and B."],
  [/\bSora Tech\b/gi, "SoraTech", "Write SoraTech as one word with capital S and T."],
  [/\bLoka Craft\b/gi, "LokaCraft", "Write LokaCraft as one word with capital L and C."],
  [/\bNB Coffee\b/gi, "NusaBrew (NB)", "Avoid 'NB Coffee'; use the official client line name NusaBrew (NB)."],
  [/\bST SaaS\b/gi, "SoraTech (ST)", "Avoid 'ST SaaS'; use the official client line name SoraTech (ST)."],
  [/\bKarsa Labs\b/gi, "Karsa Lab", "The official initiative name is Karsa Lab (singular)."],
  [/\bKS\b/g, null, "KS is ambiguous. Specify Karsa Core (KC) or Karsa Lab (KL)."],
  [/\b(?:https?:\/\/)?bit\.ly(?:\/[^\s)]*)?/gi, null, "Do not use bit.ly links; use the official s.karsastudio.id domain."],
];

// Karsa Studio must be Title Case ("Karsa Studio"). Skips URLs, emails, handles,
// and hashtags, where lowercase is normal (karsastudio.id, @karsastudio).
const BRAND_WORD = /\bkarsa\s+studio\b/gi;

function findBrandCasingIssues(text) {
  const out = [];
  for (const m of text.matchAll(BRAND_WORD)) {
    if (m[0] === "Karsa Studio") continue;
    const before = text[m.index - 1] || "";
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 2);
    if (/[./@#\-]/.test(before) || /^\.\w/.test(after)) continue;
    out.push({ index: m.index, found: m[0] });
  }
  return out;
}

function createLinePos(text) {
  let starts = null;
  return (index) => {
    if (!starts) {
      starts = [0];
      for (let i = 0; i < text.length; i++) {
        if (text.charCodeAt(i) === 10) starts.push(i + 1);
      }
    }
    let lo = 0;
    let hi = starts.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= index) lo = mid + 1;
      else hi = mid - 1;
    }
    return hi + 1;
  };
}

export function lintCopy({ text }) {
  const input = String(text || "");
  const linePos = createLinePos(input);
  const issues = [];
  let fixedText = input;

  for (const [pattern, replacement, message] of NAMING_RULES) {
    for (const m of input.matchAll(pattern)) {
      issues.push({
        severity: "error",
        rule: "product-naming",
        found: m[0],
        suggestion: replacement,
        message,
        line: linePos(m.index),
      });
    }
    if (replacement) fixedText = fixedText.replace(pattern, replacement);
  }

  const casingIssues = findBrandCasingIssues(input);
  for (const m of casingIssues) {
    issues.push({
      severity: "error",
      rule: "brand-spelling",
      found: m.found,
      suggestion: "Karsa Studio",
      message: "Karsa Studio must always be written in Title Case (Karsa Studio).",
      line: linePos(m.index),
    });
  }
  if (casingIssues.length > 0) {
    const toFix = fixedText === input ? casingIssues : findBrandCasingIssues(fixedText);
    for (let i = toFix.length - 1; i >= 0; i--) {
      const m = toFix[i];
      fixedText = fixedText.slice(0, m.index) + "Karsa Studio" + fixedText.slice(m.index + m.found.length);
    }
  }

  // First mention of a client/product line should use its full name: "NusaBrew (NB)".
  for (const p of PRODUCT_TERMS) {
    const abbr = new RegExp(`\\b${p.code}\\b`);
    const abbrIdx = input.search(abbr);
    if (abbrIdx === -1) continue;
    const fullIdx = input.toLowerCase().indexOf(p.name.toLowerCase());
    if (fullIdx === -1 || fullIdx > abbrIdx) {
      issues.push({
        severity: "warning",
        rule: "first-mention",
        found: p.code,
        suggestion: p.officialNaming,
        message: `On first mention, write the full name: ${p.officialNaming}.`,
        line: linePos(abbrIdx),
      });
    }
  }

  if (input.length > IG_CAPTION_LIMIT) {
    issues.push({
      severity: "error",
      rule: "ig-caption-length",
      found: `${input.length} characters`,
      suggestion: null,
      message: `Instagram captions are limited to ${IG_CAPTION_LIMIT} characters.`,
    });
  }
  const hashtags = input.match(/#[\p{L}\p{N}_]+/gu) || [];
  if (hashtags.length > IG_HASHTAG_LIMIT) {
    issues.push({
      severity: "error",
      rule: "ig-hashtag-limit",
      found: `${hashtags.length} hashtags`,
      suggestion: null,
      message: `Instagram allows at most ${IG_HASHTAG_LIMIT} hashtags per post.`,
    });
  }
  if (hashtags.length > 0 && !hashtags.some((h) => h.toLowerCase() === "#karsastudio")) {
    issues.push({
      severity: "warning",
      rule: "official-hashtag",
      found: null,
      suggestion: "#KarsaStudio",
      message: "Include the official hashtag #KarsaStudio.",
    });
  }

  return {
    passed: !issues.some((i) => i.severity === "error"),
    errorCount: issues.filter((i) => i.severity === "error").length,
    warningCount: issues.filter((i) => i.severity === "warning").length,
    issues,
    fixedText: fixedText !== input ? fixedText : null,
  };
}
