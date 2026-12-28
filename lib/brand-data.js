// Verified Karsa Studio Brand Data sourced from:
// - Karsa Brand Handbook 2026
// - Karsa Creative Ops Playbook 2026
// (Synthetic competition demo dataset for Tech League 2026)

export const BRAND_COLORS = [
  {
    name: "Karsa Blue",
    hex: "#037EF3",
    rgb: "3, 126, 243",
    cmyk: "98, 48, 0, 4",
    description: "Primary Karsa Studio brand identity and Karsa Core (KC) color. Energetic and trustworthy; default color when in doubt.",
    tag: "Primary",
    recommendedText: "white",
    contrastNotes: "White text 4.0:1 (AA Large/Bold) or Black text 5.3:1 (AA Pass).",
    contrastRating: {
      white: "4.0:1 (AA Large)",
      black: "5.3:1 (AA Pass)",
      best: "white",
    },
  },
  {
    name: "Nusa Coral",
    hex: "#F85A40",
    rgb: "248, 90, 64",
    cmyk: "0, 64, 74, 3",
    description: "Primary campaign color for NusaBrew (NB) artisanal coffee and beverage D2C client line.",
    tag: "NB Client Line",
    recommendedText: "black",
    contrastNotes: "Black text 6.5:1 (AA Pass) or White text for large bold headings (3.2:1 AA Large).",
    contrastRating: {
      white: "3.2:1 (AA Large)",
      black: "6.5:1 (AA Pass)",
      best: "black",
    },
  },
  {
    name: "Sora Cyan",
    hex: "#0CB9C1",
    rgb: "12, 185, 193",
    cmyk: "94, 4, 0, 24",
    description: "Primary campaign color for SoraTech (ST) B2B SaaS workflow and analytics client line.",
    tag: "ST Client Line",
    recommendedText: "black",
    contrastNotes: "Best with Black text (8.7:1 AAA Pass). Avoid white text for body copy (2.4:1 Fail).",
    contrastRating: {
      white: "2.4:1 (Fail)",
      black: "8.7:1 (AAA Pass)",
      best: "black",
    },
  },
  {
    name: "Loka Orange",
    hex: "#F48924",
    rgb: "244, 137, 36",
    cmyk: "0, 44, 85, 4",
    description: "Primary campaign color for LokaCraft (LC) local artisan homeware and retail client line.",
    tag: "LC Client Line",
    recommendedText: "black",
    contrastNotes: "Best with Black text (8.5:1 AAA Pass). Avoid white text for small copy (2.5:1 Fail).",
    contrastRating: {
      white: "2.5:1 (Fail)",
      black: "8.5:1 (AAA Pass)",
      best: "black",
    },
  },
  {
    name: "Karsa Yellow",
    hex: "#FFC845",
    rgb: "255, 200, 69",
    cmyk: "0, 24, 84, 0",
    description: "Complementary accent color from the 10-color Karsa Studio palette for energetic highlights and callouts.",
    tag: "Accent",
    recommendedText: "black",
    contrastNotes: "Best with Black text (13.6:1 AAA Pass) or Karsa Dark Grey #52565E (4.8:1 AA Pass). Never use white text.",
    contrastRating: {
      white: "1.5:1 (Fail)",
      black: "13.6:1 (AAA Pass)",
      best: "black",
    },
  },
  {
    name: "Karsa Green",
    hex: "#00C16E",
    rgb: "0, 193, 110",
    cmyk: "100, 0, 86, 0",
    description: "Complementary color from the Karsa Studio palette for growth metrics, sustainability notes, and positive cues.",
    tag: "Secondary",
    recommendedText: "black",
    contrastNotes: "Best with Black text (8.9:1 AAA Pass). Avoid white text for body copy (2.4:1 Fail).",
    contrastRating: {
      white: "2.4:1 (Fail)",
      black: "8.9:1 (AAA Pass)",
      best: "black",
    },
  },
  {
    name: "Karsa Purple",
    hex: "#7552CC",
    rgb: "117, 82, 204",
    cmyk: "43, 60, 0, 20",
    description: "Complementary color from the Karsa Studio palette for creative campaigns and dimensional accents.",
    tag: "Secondary",
    recommendedText: "white",
    contrastNotes: "Best with White text (5.5:1 AA Pass) or Black for large headings (3.8:1 AA Large).",
    contrastRating: {
      white: "5.5:1 (AA Pass)",
      black: "3.8:1 (AA Large)",
      best: "white",
    },
  },
  {
    name: "Karsa Dark Grey",
    hex: "#52565E",
    rgb: "82, 86, 94",
    cmyk: "69, 58, 49, 27",
    description: "Official dark neutral from Karsa Brand Handbook 2026 for legible body text, subheads, and dark containers.",
    tag: "Neutral Dark",
    recommendedText: "white",
    contrastNotes: "Best with White text (7.4:1 AAA Pass). Also passes AA/AAA on light neutral #F3F4F7 (6.7:1).",
    contrastRating: {
      white: "7.4:1 (AAA Pass)",
      black: "2.9:1 (Fail)",
      best: "white",
    },
  },
  {
    name: "Karsa Light Grey",
    hex: "#CACCD1",
    rgb: "202, 204, 209",
    cmyk: "20, 14, 12, 0",
    description: "Official mid-light neutral from Karsa Brand Handbook 2026 for dividers, subtle frames, and secondary surfaces.",
    tag: "Neutral",
    recommendedText: "black",
    contrastNotes: "Best with Black text (13.1:1 AAA Pass) or Karsa Dark Grey #52565E (4.6:1 AA Pass).",
    contrastRating: {
      white: "1.6:1 (Fail)",
      black: "13.1:1 (AAA Pass)",
      best: "black",
    },
  },
  {
    name: "Karsa Off-White",
    hex: "#F3F4F7",
    rgb: "243, 244, 247",
    cmyk: "3, 2, 1, 0",
    description: "Official light neutral surface from Karsa Brand Handbook 2026 for feeds, cards, and clean document backgrounds.",
    tag: "Neutral Light",
    recommendedText: "black",
    contrastNotes: "Best with Black text (19.1:1 AAA Pass) or Karsa Dark Grey #52565E (6.7:1 AA Pass).",
    contrastRating: {
      white: "1.1:1 (Fail)",
      black: "19.1:1 (AAA Pass)",
      best: "black",
    },
  },
];

// Official campaign gradient palettes (Karsa Brand Handbook 2026)
export const AIDN_INITIATIVE_COLORS = [
  { name: "NusaBrew Seasonal", from: "#F75940", to: "#CC4125", category: "Client Campaign" },
  { name: "SoraTech Launch", from: "#0CB9C1", to: "#037EF3", category: "Client Campaign" },
  { name: "LokaCraft Heritage", from: "#EE8421", to: "#BF6612", category: "Client Campaign" },
  { name: "Karsa Impact Lab", from: "#037EF3", to: "#52565E", category: "Studio Initiative" },
  { name: "Karsa Spotlight", from: "#FFC602", to: "#FFAB40", category: "Studio Initiative" },
];

// Core agency color standards (Karsa Creative Ops Playbook 2026)
export const BANDUNG_LOCAL_COLORS = [
  { name: "Karsa Corporate", primary: "#037EF3", secondary: "#FFFFFF", note: "Karsa Blue and White only for agency corporate announcements." },
  { name: "Karsa Showcase", primary: "#0B5394", secondary: "#CC0000", note: "Monthly portfolio showcase and case study highlights." },
];

export const PRODUCT_TERMS = [
  {
    code: "NB",
    name: "NusaBrew",
    definition: "Local artisanal coffee and cold-brew D2C beverage brand managed by Karsa Studio for seasonal retail campaigns.",
    rule: "Always write NusaBrew as one word with capital N and B; pair with Nusa Coral #F85A40 and include the 'by Karsa Studio' endorsement lockup.",
    officialNaming: "NusaBrew (NB)",
    commonMistakes: [
      "Nusa Brew",
      "NB Coffee",
      "Nusabrew (lowercase b)",
      "Karsa Coffee",
    ],
    boilerplate: "NusaBrew (NB) is a local artisanal coffee and cold-brew D2C brand crafted for everyday creators, highlighting small-batch Indonesian beans and clean seasonal packaging.",
  },
  {
    code: "ST",
    name: "SoraTech",
    definition: "B2B SaaS workflow and analytics platform supported by Karsa Studio for product launches and demand-generation campaigns.",
    rule: "Always write SoraTech as one word with capital S and T; pair with Sora Cyan #0CB9C1 and include the 'by Karsa Studio' endorsement lockup.",
    officialNaming: "SoraTech (ST)",
    commonMistakes: [
      "Sora Tech",
      "ST SaaS",
      "Soratech (lowercase t)",
      "Sora Software",
    ],
    boilerplate: "SoraTech (ST) is a B2B SaaS workflow and analytics platform that helps growing digital teams automate reporting, coordinate deliverables, and accelerate campaign launches.",
  },
  {
    code: "LC",
    name: "LokaCraft",
    definition: "Local artisan homeware and craft retail brand managed by Karsa Studio for storytelling carousels and marketplace drops.",
    rule: "Always write LokaCraft as one word with capital L and C; pair with Loka Orange #F48924 and include the 'by Karsa Studio' endorsement lockup.",
    officialNaming: "LokaCraft (LC)",
    commonMistakes: [
      "Loka Craft",
      "Lokacraft (lowercase c)",
      "LC Craft",
      "Karsa Craft",
    ],
    boilerplate: "LokaCraft (LC) is a local artisan homeware and craft retail brand connecting Indonesian makers with modern homes through small-batch, sustainably produced pieces.",
  },
  {
    code: "KC",
    name: "Karsa Core",
    definition: "Karsa Studio corporate identity, recruitment, partnership decks, and agency-wide announcements.",
    rule: "Write Karsa Studio with both words capitalized and use Karsa Blue #037EF3. Never abbreviate as KS (ambiguous with Karsa Lab).",
    officialNaming: "Karsa Core (KC)",
    commonMistakes: [
      "KS (ambiguous abbreviation)",
      "karsa studio (lowercase)",
      "Karsa Agency",
    ],
    boilerplate: "Karsa Core (KC) represents Karsa Studio's corporate identity, studio culture, client partnerships, and creative operations standards.",
  },
  {
    code: "KL",
    name: "Karsa Lab",
    definition: "Creative R&D initiative hosting public workshops, open design critiques, and community design sprints.",
    rule: "Standalone initiative badge: do not attach the 'by Karsa Studio' endorsement lockup on Karsa Lab visuals. Use Karsa Spotlight gradient #FFC602 to #FFAB40.",
    officialNaming: "Karsa Lab (KL)",
    commonMistakes: [
      "KS (ambiguous abbreviation)",
      "Karsa Labs (extra s)",
      "KL with 'by Karsa Studio' lockup",
    ],
    boilerplate: "Karsa Lab (KL) is Karsa Studio's open R&D initiative delivering practical creative workshops, design system critiques, and rapid brand sprints for Indonesia's digital economy.",
  },
];

export const LOGO_GUIDELINES = {
  clearspaceRatio: "Karsa Wordmark: 1/7 L (left/right), 1 W (top/bottom) | Karsa Monogram: 1/3 L (left/right), 1/4 W (top/bottom)",
  driveLink: "https://drive.google.com",
  dos: [
    "Maintain handbook clearspace: 1/7 Wordmark Length (left & right) and 1 Wordmark Width (top & bottom) for The Karsa Wordmark; 1/3 L and 1/4 W for The Karsa Monogram.",
    "Use The Karsa Wordmark horizontally in one of its four official color variants, whichever reads most clearly on your background.",
    "Use The Karsa Monogram only in white or Karsa Blue on a flat-colored background, as compact icons (favicons/avatars) or clean watermarks.",
    "Endorse client line logos (NusaBrew, SoraTech, LokaCraft) with 'by Karsa Studio', and keep Karsa Lab (KL) as a standalone badge without the endorsement lockup.",
    "Download master vector files (SVG / PNG) and official Lato & Raleway fonts from the Karsa Studio Brand Assets Google Drive.",
  ],
  donts: [
    {
      id: "stretched",
      title: "Aspect Ratio Distortion / Squish or Skew",
      badge: "Strictly Forbidden",
      description: "Never stretch, flatten, slant, or rotate the Karsa Wordmark or Karsa Monogram in any direction (Karsa Brand Handbook 2026).",
    },
    {
      id: "crowded",
      title: "Clearspace Violation",
      badge: "Restricted Zone",
      description: "Never place headlines, badges, or other elements inside the logo clearspace boundary (Karsa Brand Handbook 2026).",
    },
    {
      id: "low_contrast",
      title: "Cluttered Background or Low Opacity",
      badge: "Low Readability",
      description: "Never place the logo on busy/cluttered backgrounds or lower its opacity below 100% (Karsa Brand Handbook 2026).",
    },
    {
      id: "color_alteration",
      title: "Color, Font, or Shadow Modification",
      badge: "Off-Guideline",
      description: "Never change the logo font, recolor outside official variants, add drop shadows, or use outdated draft wordmarks (Karsa Brand Handbook 2026).",
    },
  ],
};

export const APPROVAL_WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Drafting & Visual Layout",
    shortTitle: "Drafting",
    role: "Creative Member",
    description: "Complete visual copy and layout in Figma/Canva using official templates, the 10-color Karsa palette, and official fonts.",
    checklist: [
      "Uses official Karsa 10-color palette (#037EF3, #52565E, #FFC845, client line colors)",
      "Logo clearspace maintained (1/7 L & 1 W for Wordmark; 1/3 L & 1/4 W for Monogram)",
      "Official fonts: Lato (body, Lato Light for sub-messages) & Raleway (campaign/client titles)",
    ],
  },
  {
    step: 2,
    title: "Peer Review & Brand Hygiene",
    shortTitle: "Peer Review",
    role: "Fellow Designer / Copywriter",
    description: "Cross-check with creative teammates to catch typos, verify official client names, and confirm no personal contacts or unapproved links appear.",
    checklist: [
      "Accurate client line naming (NB, ST, LC, KC, KL)",
      "No personal contacts (WA/LINE/personal email) or third-party watermarks on visuals",
      "Official s.karsastudio.id shortlink / active CTA (never bit.ly)",
    ],
  },
  {
    step: 3,
    title: "Team Leader Filtering",
    shortTitle: "TL Filtering",
    role: "Team Leader Brand Management",
    description: "Internal Brand Management filtering against Karsa Brand Handbook 2026 and client playbooks before quality audit.",
    checklist: [
      "Tone of voice: Crisp, modern, empowering, and approachable",
      "Single logo positioning per slide (corner OR centered lockup, never duplicated)",
      "Logged in the Karsa Creative Ops CTA tracker",
    ],
  },
  {
    step: 4,
    title: "Brand Quality Audit",
    shortTitle: "Quality Audit",
    role: "Brand QA Reviewer",
    description: "Final compliance verification (Mon-Sat, 09:00-18:00 WIB) checking WCAG contrast, endorsement lockup rules, and caption accuracy.",
    checklist: [
      "Passed WCAG AA contrast check and automated Minerva Design Review",
      "Compliant with Karsa Brand Handbook 2026 and Karsa Creative Ops Playbook 2026",
      "Export files ready in PNG/JPG (4:5 carousel or 9:16 Reels cover safe area)",
    ],
  },
  {
    step: 5,
    title: "Final Sign-off & Publishing",
    shortTitle: "Publishing",
    role: "Creative Director",
    description: "Final green light by the Creative Director, scheduling on official client channels, and archiving publication proof.",
    checklist: [
      "Final campaign & partner material sign-off",
      "Reels / carousel cover thumbnail ready (4:5 centered focal square)",
      "Official hashtag #KarsaStudio included & publish link logged",
    ],
  },
];

export const APPROVAL_REQUEST_TEMPLATE = `Hello [Team Leader Brand Management / Creative Director]! Submitting a content draft for review & approval:

Content Details:
- Content Title: [Content / Campaign Title]
- Client Line / Initiative: [NB / ST / LC / KC / KL / Brand Awareness]
- Channel: [Instagram Feeds / Reels / Carousel / Story / TikTok]
- Scheduled Publish: [Publish Date & Time]
- Asset & Draft Link: [Google Drive / Figma Link]

Brand Hygiene Checklist:
[x] Color palette matches official Karsa Brand Handbook 2026 HEX codes
[x] Logo clearspace (1/7 L, 1 W) & original proportions preserved (no stretching/shadow)
[x] Official fonts (Lato / Raleway) & client naming verified (NB / ST / LC / KC / KL)
[x] No personal contacts or bit.ly links; compliant tone of voice & caption

Looking forward to your feedback and guidance. Thank you!`;

export const STARTER_QUESTIONS = [
  {
    title: "Color Palette & HEX Codes",
    prompt: "Can you share the official Karsa Studio color palette, HEX codes, and contrast combination rules?",
    category: "Visual Identity",
  },
  {
    title: "Logo Usage Rules",
    prompt: "What are the official Karsa Wordmark and Monogram logo usage rules and clearspace requirements?",
    category: "Branding",
  },
  {
    title: "Client & Product Naming",
    prompt: "What are the official naming rules for Karsa Studio client lines like NusaBrew, SoraTech, and LokaCraft?",
    category: "Copywriting",
  },
  {
    title: "Content Approval Workflow",
    prompt: "What is the social media content approval workflow and SOP before publishing?",
    category: "Workflow",
  },
  {
    title: "Tone of Voice & Captions",
    prompt: "What are the Karsa Studio Tone of Voice guidelines for writing Instagram captions?",
    category: "Social Media",
  },
  {
    title: "New Creative Member Checklist",
    prompt: "As a new creative member at Karsa Studio, what should I prepare in my first week?",
    category: "Onboarding",
  },
];

export const ESCALATION_CONTACTS = [
  {
    role: "Team Leader Brand Management",
    entity: "Karsa Studio (Team Leader Filtering)",
    responsibility: "Internal creative filtering against Karsa Brand Handbook 2026 and client playbooks before brand quality audit.",
  },
  {
    role: "Brand QA Reviewer",
    entity: "Karsa Studio (Brand Quality Audit)",
    responsibility: "Compliance verification (Mon-Sat, 09:00-18:00 WIB) covering WCAG contrast, endorsement lockups, and caption hygiene.",
  },
  {
    role: "Creative Director",
    entity: "Karsa Studio (Final Sign-off)",
    responsibility: "Final campaign approval, client partnership sign-off, strategy alignment, and guideline escalation.",
  },
];
