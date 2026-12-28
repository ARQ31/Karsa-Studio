// Logo Do's and Don'ts sourced from Karsa Brand Handbook 2026.
//
// How to add example images (1:1 square ratio):
//   1. Place image files inside public/brand/
//   2. Set the `image` field to its path, e.g., image: "/brand/logo-do-1.png"
//   3. (Optional) set `imageAlt` for accessible description
// While `image` is empty, cards render a placeholder showing `suggestedFile`.

export const LOGO_RULE_GROUPS = [
  { id: "karsa-wordmark", label: "The Karsa Wordmark", source: "Karsa Brand Handbook 2026" },
  { id: "karsa-monogram", label: "The Karsa Monogram", source: "Karsa Brand Handbook 2026" },
];

export const LOGO_RULES = [
  // ---------------------------------------------------------------
  // THE KARSA WORDMARK - DO
  // ---------------------------------------------------------------
  {
    id: "logo-do-1",
    group: "karsa-wordmark",
    type: "do",
    title: "Use horizontal orientation",
    description:
      "The Karsa Wordmark may only be used horizontally to preserve visual consistency across agency decks, social feeds, and client endorsements.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-do-1.png",
  },
  {
    id: "logo-do-2",
    group: "karsa-wordmark",
    type: "do",
    title: "Choose one of the four official color variants",
    description:
      "Use one of the four official color variants (Karsa Blue, Solid White, Solid Black, or Blue-White) depending on whichever reads most clearly on your background.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-do-2.png",
  },
  {
    id: "logo-do-3",
    group: "karsa-wordmark",
    type: "do",
    title: "Maintain safe clearspace",
    description:
      "Leave at least 1/7 Wordmark Length of clearspace on the left and right sides, and 1 Wordmark Width above and below. Never place text or badges inside this boundary.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-do-3.png",
  },

  // ---------------------------------------------------------------
  // THE KARSA WORDMARK - DON'T
  // ---------------------------------------------------------------
  {
    id: "logo-dont-1",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not change the font",
    description: "Never replace the official wordmark typeface with any other font.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-1.png",
  },
  {
    id: "logo-dont-2",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not change official colors",
    description: "Never recolor the wordmark outside the four official color variants.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-2.png",
  },
  {
    id: "logo-dont-3",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not squish or skew",
    description: "Never stretch, flatten, or slant the proportions of the wordmark.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-3.png",
  },
  {
    id: "logo-dont-4",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not rotate the logo",
    description: "Never rotate the wordmark in any direction.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-4.png",
  },
  {
    id: "logo-dont-5",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not place on busy backgrounds",
    description: "Never place the wordmark over cluttered or highly detailed backgrounds.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-5.png",
  },
  {
    id: "logo-dont-6",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not invade logo clearspace",
    description: "Never place any text, graphics, or badges inside the wordmark's clearspace zone.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-6.png",
  },
  {
    id: "logo-dont-7",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not alter opacity",
    description: "Never reduce or modify the wordmark's opacity below 100%.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-7.png",
  },
  {
    id: "logo-dont-8",
    group: "karsa-wordmark",
    type: "dont",
    title: "Do not add drop shadows",
    description: "Never apply shadow effects to the wordmark.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "logo-dont-8.png",
  },

  // ---------------------------------------------------------------
  // THE KARSA MONOGRAM - DO
  // ---------------------------------------------------------------
  {
    id: "monogram-do-1",
    group: "karsa-monogram",
    type: "do",
    title: "Use only white or blue on flat backgrounds",
    description:
      "The Karsa Monogram must only appear in white or Karsa Blue on a flat-colored background to remain crisp at small sizes.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-do-1.png",
  },
  {
    id: "monogram-do-2",
    group: "karsa-monogram",
    type: "do",
    title: "Adapt background color for campaigns",
    description:
      "The background color may change to match official client campaigns (NB, ST, LC, KL), as long as the monogram remains white or Karsa Blue.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-do-2.png",
  },
  {
    id: "monogram-do-3",
    group: "karsa-monogram",
    type: "do",
    title: "Maintain safe clearspace",
    description:
      "Leave at least 1/3 Monogram Length on the left and right sides, and 1/4 Monogram Width above and below.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-do-3.png",
  },
  {
    id: "monogram-do-4",
    group: "karsa-monogram",
    type: "do",
    title: "Use as a compact icon",
    description:
      "Always use the Karsa Monogram for profile pictures, favicons, or any touchpoint requiring a compact mark.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-do-4.png",
  },
  {
    id: "monogram-do-5",
    group: "karsa-monogram",
    type: "do",
    title: "Use as a watermark",
    description:
      "Subtle monograms keep deliverables recognizable while keeping slide layouts clean. Approved watermark templates live in Karsa Brand Handbook 2026.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-do-5.png",
  },

  // ---------------------------------------------------------------
  // THE KARSA MONOGRAM - DON'T
  // ---------------------------------------------------------------
  {
    id: "monogram-dont-1",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not change official colors",
    description: "Never alter official colors. The Karsa Monogram may only be white or Karsa Blue.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-1.png",
  },
  {
    id: "monogram-dont-2",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not squish or skew",
    description: "Never stretch, flatten, or slant the proportions.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-2.png",
  },
  {
    id: "monogram-dont-3",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not rotate the logo",
    description: "Never rotate the Karsa Monogram in any direction.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-3.png",
  },
  {
    id: "monogram-dont-4",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not place on busy backgrounds",
    description: "Never place the mark over cluttered or highly detailed backgrounds.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-4.png",
  },
  {
    id: "monogram-dont-5",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not invade logo clearspace",
    description: "Never place any element inside the monogram's safe clearspace.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-5.png",
  },
  {
    id: "monogram-dont-6",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not alter opacity",
    description: "Never lower or modify the monogram's opacity from full.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-6.png",
  },
  {
    id: "monogram-dont-7",
    group: "karsa-monogram",
    type: "dont",
    title: "Do not add drop shadows",
    description: "Never apply shadow effects to the mark.",
    source: "Karsa Brand Handbook 2026",
    image: "",
    imageAlt: "",
    suggestedFile: "monogram-dont-7.png",
  },
];
