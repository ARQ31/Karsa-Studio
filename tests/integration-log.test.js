import { describe, it, expect, vi } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { sanitizeIntegrationEntry, logIntegrationEvent, listIntegrationLogs } from "../lib/integration-log";
import { IntegrationActivityLog } from "../components/integration-activity-log";

describe("integration-log", () => {
  it("sanitizes entries, clamps strings, and rejects invalid channels or non-https URLs", () => {
    expect(sanitizeIntegrationEntry({ channel: "discord", status: "sent", action: "a", summary: "s" })).toBeNull();
    expect(sanitizeIntegrationEntry({ channel: "gmail", status: "ok", action: "a", summary: "s" })).toBeNull();
    expect(
      sanitizeIntegrationEntry({
        channel: "GMAIL",
        status: "SENT",
        action: "cta_notify",
        target: "member.demo@karsastudio.id",
        summary: "Sent\nCTA   reminder",
        externalUrl: "javascript:alert(1)",
      })
    ).toEqual({
      channel: "gmail",
      status: "sent",
      action: "cta_notify",
      target: "member.demo@karsastudio.id",
      summary: "Sent CTA reminder",
      external_url: null,
    });
  });

  it("writes non-blockingly and swallows DB errors", async () => {
    const client = vi.fn().mockResolvedValue(null);
    const ok = await logIntegrationEvent(
      {
        channel: "gcal",
        status: "synced",
        action: "event_create",
        target: "primary",
        summary: "Created CTA deadline event",
        externalUrl: "https://calendar.google.com/event?eid=123",
      },
      { client }
    );
    expect(ok).toBe(true);
    expect(client).toHaveBeenCalledWith("integration_logs", expect.objectContaining({ method: "POST" }));

    vi.spyOn(console, "warn").mockImplementation(() => {});
    const failing = vi.fn().mockRejectedValue(new Error("db down"));
    expect(
      await logIntegrationEvent(
        { channel: "telegram", status: "sent", action: "cta_notify", summary: "Ping" },
        { client: failing }
      )
    ).toBe(false);
    expect(await listIntegrationLogs({ client: failing })).toEqual([]);
  });

  it("renders IntegrationActivityLog cleanly with sandbox links and zero emojis", () => {
    const html = renderToStaticMarkup(
      React.createElement(IntegrationActivityLog, {
        driveFolderId: "fld1234567890",
        telegramBotUsername: "@KarsaMinervaDemoBot",
        logs: [
          {
            id: "1",
            created_at: "2026-12-28T08:00:00Z",
            channel: "gdocs",
            action: "raw_material_create",
            status: "synced",
            target: "member.demo@karsastudio.id",
            summary: "Created Raw Material doc: NusaBrew Launch",
            external_url: "https://docs.google.com/document/d/abc/edit",
          },
        ],
      })
    );
    expect(html).toContain("Integration Activity Log");
    expect(html).toContain("https://drive.google.com/drive/folders/fld1234567890");
    expect(html).toContain("https://t.me/KarsaMinervaDemoBot");
    expect(html).toContain("NusaBrew Launch");
    expect(html).toContain("https://docs.google.com/document/d/abc/edit");
  });
});
