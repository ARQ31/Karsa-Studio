import { describe, it, expect, vi } from "vitest";
import { checkContrast, contrastRatio, resolveColor } from "../lib/agent/tools/contrast";
import { lintCopy } from "../lib/agent/tools/lint-copy";
import { createLocalRetriever } from "../lib/agent/retrievers/local";
import { getRetriever, searchKnowledge } from "../lib/agent/retrievers";
import { runTool, TOOL_DEFINITIONS } from "../lib/agent/tools";

describe("check_contrast", () => {
  it("computes WCAG ratios", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 1);
    expect(contrastRatio("#FFFFFF", "#FFFFFF")).toBeCloseTo(1, 5);
  });

  it("resolves HEX, short HEX, brand names and white/black", () => {
    expect(resolveColor("037ef3")).toEqual({ hex: "#037EF3", name: "Karsa Blue" });
    expect(resolveColor("#fff").hex).toBe("#FFFFFF");
    expect(resolveColor("dark grey").hex).toBe("#52565E");
    expect(resolveColor("Karsa Yellow").hex).toBe("#FFC845");
    expect(resolveColor("putih").hex).toBe("#FFFFFF");
    expect(resolveColor("kuning Karsa").hex).toBe("#FFC845");
    expect(resolveColor("warna biru").hex).toBe("#037EF3");
    expect(resolveColor("magenta")).toBeNull();
  });

  it("passes white on Karsa Dark Grey for normal text", () => {
    const r = checkContrast({ foreground: "white", background: "Dark Grey" });
    expect(r.passes.normalTextAAA).toBe(true);
    expect(r.betterForegrounds).toBeUndefined();
  });

  it("fails white on Bright Yellow and suggests passing colors", () => {
    const r = checkContrast({ foreground: "#FFFFFF", background: "#FFC845" });
    expect(r.passes.normalTextAA).toBe(false);
    expect(r.betterForegrounds.length).toBeGreaterThan(0);
    expect(r.betterForegrounds.every((c) => c.ratio >= 4.5)).toBe(true);
  });

  it("returns an error for unknown colors", () => {
    expect(checkContrast({ foreground: "magenta", background: "white" }).error).toMatch(/magenta/);
  });
});

describe("lint_copy", () => {
  it("passes clean copy", () => {
    const r = lintCopy({
      text: "Try NusaBrew (NB) from Karsa Studio today! #KarsaStudio",
    });
    expect(r.passed).toBe(true);
    expect(r.issues).toEqual([]);
    expect(r.fixedText).toBeNull();
  });

  it("fixes split client names and Karsa Labs", () => {
    const r = lintCopy({
      text: "Launch Sora Tech and Loka Craft with Karsa Labs!",
    });
    expect(r.passed).toBe(false);
    expect(r.issues.map((i) => i.found)).toEqual(
      expect.arrayContaining(["Sora Tech", "Loka Craft", "Karsa Labs"])
    );
    expect(r.fixedText).toBe("Launch SoraTech and LokaCraft with Karsa Lab!");
  });

  it("flags ambiguous KS without auto-fixing it", () => {
    const r = lintCopy({ text: "Program KS buka lagi!" });
    const ks = r.issues.find((i) => i.found === "KS");
    expect(ks.suggestion).toBeNull();
    expect(r.fixedText).toBeNull();
  });

  it("fixes Karsa Studio casing but leaves URLs, emails and handles alone", () => {
    const r = lintCopy({
      text: "Join karsa studio! Info: karsastudio.id, @karsastudio, hi@karsastudio.id. KARSA STUDIO rocks.",
    });
    expect(r.issues.filter((i) => i.rule === "brand-spelling").map((i) => i.found)).toEqual([
      "karsa studio",
      "KARSA STUDIO",
    ]);
    expect(r.fixedText).toBe(
      "Join Karsa Studio! Info: karsastudio.id, @karsastudio, hi@karsastudio.id. Karsa Studio rocks."
    );
  });

  it("warns when an abbreviation comes before the full client name", () => {
    const r = lintCopy({ text: "Try NB today!" });
    const w = r.issues.find((i) => i.rule === "first-mention");
    expect(w.severity).toBe("warning");
    expect(w.suggestion).toBe("NusaBrew (NB)");
    expect(r.passed).toBe(true);
  });

  it("checks Instagram limits and the official hashtag", () => {
    const tags = Array.from({ length: 31 }, (_, i) => `#tag${i}`).join(" ");
    const r = lintCopy({ text: `${"a".repeat(2200)} ${tags}` });
    const rules = r.issues.map((i) => i.rule);
    expect(rules).toEqual(
      expect.arrayContaining(["ig-caption-length", "ig-hashtag-limit", "official-hashtag"])
    );
  });
});

describe("retrievers", () => {
  it("local retriever finds brand data by keywords", async () => {
    const results = await createLocalRetriever().search("kode hex warna kuning");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].text).toMatch(/#/);
    expect(results[0].source).toBeTruthy();
  });

  it("local retriever returns nothing for stopwords only", async () => {
    expect(await createLocalRetriever().search("yang dan di")).toEqual([]);
  });

  it("picks astra only when its env vars are set", () => {
    expect(getRetriever({}).name).toBe("local");
    expect(
      getRetriever({ ASTRA_DB_API_ENDPOINT: "https://x", ASTRA_DB_APPLICATION_TOKEN: "t" }).name
    ).toBe("astra");
    expect(
      getRetriever({ RETRIEVER: "local", ASTRA_DB_API_ENDPOINT: "https://x", ASTRA_DB_APPLICATION_TOKEN: "t" }).name
    ).toBe("local");
  });

  it("falls back to local data when the main retriever fails", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const broken = { name: "astra", search: async () => { throw new Error("down"); } };
    const r = await searchKnowledge("warna logo", { retriever: broken });
    expect(r.retriever).toBe("local");
    expect(r.degraded).toBe(true);
    expect(r.results.length).toBeGreaterThan(0);
    vi.restoreAllMocks();
  });
});

describe("tool registry", () => {
  it("exposes valid function definitions", () => {
    const names = TOOL_DEFINITIONS.map((d) => d.function.name);
    expect(names).toEqual(["search_guidelines", "show_widget", "check_contrast", "lint_copy", "get_onboarding_progress", "start_quiz", "review_design", "get_content_brief", "save_draft", "prepare_approval_request", "list_drive_folder"]);
    for (const d of TOOL_DEFINITIONS) {
      expect(d.type).toBe("function");
      expect(d.function.parameters.type).toBe("object");
    }
  });

  it("show_widget maps short names to widget types", async () => {
    let widget = null;
    const ctx = { setWidget: (t) => (widget = t), addSources: () => {} };
    await runTool("show_widget", { type: "color_swatch" }, ctx);
    expect(widget).toBe("COLOR_SWATCH_WIDGET");
    expect((await runTool("show_widget", { type: "NOPE" }, ctx)).error).toBeTruthy();
  });

  it("show_widget returns the widget's facts and a citable source", async () => {
    const sources = [];
    const ctx = { setWidget: () => {}, addSources: (l) => sources.push(...l) };
    const colors = await runTool("show_widget", { type: "COLOR_SWATCH" }, ctx);
    expect(colors.facts.map((c) => c.hex)).toContain("#FFC845");
    expect(colors.facts.length).toBe(10);
    const approval = await runTool("show_widget", { type: "APPROVAL_PIC" }, ctx);
    expect(approval.facts.steps.length).toBe(5);
    expect(approval.source).toBeTruthy();
    expect(sources).toContain(approval.source);
  });

  it("computed tools report a source", async () => {
    const sources = [];
    const ctx = { setWidget: () => {}, addSources: (l) => sources.push(...l) };
    const r = await runTool("check_contrast", { foreground: "white", background: "kuning" }, ctx);
    expect(r.background.hex).toBe("#FFC845");
    expect(r.source).toMatch(/WCAG/);
    expect((await runTool("lint_copy", { text: "GTA" }, ctx)).source).toBeTruthy();
    expect(sources.length).toBe(2);
    expect((await runTool("unknown_tool", {}, ctx)).error).toMatch(/Unknown tool/);
  });
});
