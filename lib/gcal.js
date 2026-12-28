// Google Calendar sync for CTAs (server-only, REST + fetch, no SDK).
// Minerva's sender account owns one event per CTA and invites the probies as
// attendees, so the event shows up in each probie's own Google Calendar.
// Reuses the Gmail OAuth refresh token, which must also have the
// https://www.googleapis.com/auth/calendar.events scope.
// Env: GCAL_ENABLED=1, GCAL_CALENDAR_ID (default "primary"),
//      GCAL_SEND_UPDATES (all | none, default all).
import { fetchWithTimeout } from "./http";
import { getGmailConfig, getAccessToken } from "./gmail";
import { formatDue } from "./cta/logic";
import { logIntegrationEvent } from "./integration-log";

const API = "https://www.googleapis.com/calendar/v3/calendars";
const BLOCK_MS = 30 * 60 * 1000; // event = 30 min block ending at the deadline

export function getGcalConfig(env = process.env) {
  if (!/^(1|true|yes)$/i.test(String(env.GCAL_ENABLED || "").trim())) return null;
  const gmail = getGmailConfig(env);
  if (!gmail) return null;
  return {
    ...gmail,
    calendarId: String(env.GCAL_CALENDAR_ID || "").trim() || "primary",
    sendUpdates: String(env.GCAL_SEND_UPDATES || "").trim() === "none" ? "none" : "all",
  };
}

export function buildCtaEventDescription({ title, description, link, due_at }, appUrl) {
  const ctaUrl = appUrl ? `${appUrl}/cta` : "";
  return [
    "This is a CTA (creative task) assigned by your Team Leader at Karsa Studio.",
    "",
    "TASK",
    title,
    "",
    "DEADLINE",
    formatDue(due_at),
    "(This calendar block ends exactly at the deadline.)",
    ...(description ? ["", "TEAM LEADER INSTRUCTIONS", description] : []),
    ...(link ? ["", "REFERENCE DOCUMENT", link] : []),
    "",
    "HOW TO COMPLETE",
    "1. Complete the task according to the instructions above before the deadline.",
    ctaUrl ? `2. Open the Minerva CTA page: ${ctaUrl}` : "2. Open the CTA page in Minerva.",
    '3. Click "Mark as done" on this CTA so your Team Leader knows your task is complete.',
    "",
    "NOTES",
    "- Replying Yes/No to this Google Calendar invite does not count as completed. Completion is only recorded on the Minerva CTA page.",
    "- This event updates automatically if your Team Leader changes the deadline or instructions, and is removed if the CTA is deleted.",
    "- Reminders are also sent via Gmail (and Telegram, if connected) on D-3, D-1, and deadline day.",
    "",
    "Minerva - Karsa Studio Creative Ops Agent",
  ].join("\n");
}

export function buildCtaEvent(cta, attendeeEmails, appUrl) {
  const end = new Date(cta.due_at);
  const start = new Date(end.getTime() - BLOCK_MS);
  return {
    summary: `[CTA] ${cta.title}`,
    description: buildCtaEventDescription(cta, appUrl),
    start: { dateTime: start.toISOString(), timeZone: "Asia/Jakarta" },
    end: { dateTime: end.toISOString(), timeZone: "Asia/Jakarta" },
    attendees: [...new Set(attendeeEmails.filter(Boolean))].map((email) => ({ email })),
    guestsCanSeeOtherGuests: false, // probies don't see each other's emails
    guestsCanInviteOthers: false,
    ...(appUrl ? { source: { title: "Minerva CTA Page", url: `${appUrl}/cta` } } : {}),
  };
}

async function call(cfg, method, path, body) {
  const token = await getAccessToken(cfg);
  const url = `${API}/${encodeURIComponent(cfg.calendarId)}/events${path}`;
  return fetchWithTimeout(
    url,
    {
      method,
      headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    },
    8000
  );
}

async function fail(res) {
  const text = await res.text().catch(() => "");
  return new Error(`Calendar API ${res.status}: ${text.slice(0, 200)}`);
}

export async function createCtaEvent(cfg, event) {
  const res = await call(cfg, "POST", `?sendUpdates=${cfg.sendUpdates}`, event);
  if (!res.ok) {
    void logIntegrationEvent({
      channel: "gcal",
      action: "event_create",
      status: "failed",
      target: cfg.calendarId,
      summary: `Failed to create calendar event: ${event?.summary || "CTA"}`,
    });
    throw await fail(res);
  }
  const data = await res.json();
  void logIntegrationEvent({
    channel: "gcal",
    action: "event_create",
    status: "synced",
    target: cfg.calendarId,
    summary: `Created calendar event: ${event?.summary || "CTA"}`,
    externalUrl: data?.htmlLink || null,
  });
  return data.id;
}

// Returns the event id (a new one if the old event was deleted in Calendar).
export async function updateCtaEvent(cfg, eventId, event) {
  const res = await call(cfg, "PATCH", `/${encodeURIComponent(eventId)}?sendUpdates=${cfg.sendUpdates}`, event);
  if (res.status === 404 || res.status === 410) return createCtaEvent(cfg, event);
  if (!res.ok) throw await fail(res);
  void logIntegrationEvent({
    channel: "gcal",
    action: "event_update",
    status: "synced",
    target: cfg.calendarId,
    summary: `Updated calendar event: ${event?.summary || eventId}`,
  });
  return eventId;
}

export async function deleteCtaEvent(cfg, eventId) {
  const res = await call(cfg, "DELETE", `/${encodeURIComponent(eventId)}?sendUpdates=${cfg.sendUpdates}`);
  if (!res.ok && res.status !== 404 && res.status !== 410) throw await fail(res);
  void logIntegrationEvent({
    channel: "gcal",
    action: "event_delete",
    status: "synced",
    target: cfg.calendarId,
    summary: `Deleted calendar event (${String(eventId).slice(0, 40)})`,
  });
}
