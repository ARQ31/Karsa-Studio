// Non-blocking audit log for live external sandbox integrations
// (Telegram, Gmail, Google Calendar, Google Docs, Google Drive).
import { createPostgrest, supabaseEnv } from "./store/postgrest";

const ALLOWED_CHANNELS = new Set(["telegram", "gmail", "gcal", "gdocs", "gdrive"]);
const ALLOWED_STATUSES = new Set(["sent", "synced", "failed", "skipped"]);

const clamp = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export function sanitizeIntegrationEntry(entry = {}) {
  const channel = String(entry.channel || "").trim().toLowerCase();
  const status = String(entry.status || "").trim().toLowerCase();
  if (!ALLOWED_CHANNELS.has(channel) || !ALLOWED_STATUSES.has(status)) return null;
  const action = clamp(entry.action, 80);
  const summary = clamp(entry.summary, 240);
  if (!action || !summary) return null;
  const rawTarget = entry.target ? clamp(entry.target, 160) : null;
  const rawUrl = typeof entry.externalUrl === "string" ? entry.externalUrl.trim() : "";
  const external_url = rawUrl.startsWith("https://") && rawUrl.length <= 500 ? rawUrl : null;
  return {
    channel,
    action,
    status,
    target: rawTarget || null,
    summary,
    external_url,
  };
}

export async function logIntegrationEvent(entry, { env = process.env, client = null } = {}) {
  const row = sanitizeIntegrationEntry(entry);
  if (!row) return false;
  if (!client) {
    if (env.NODE_ENV === "test") return false;
    const sb = supabaseEnv(env);
    if (!sb) return false;
    client = createPostgrest(sb);
  }
  try {
    await client("integration_logs", { method: "POST", body: row });
    return true;
  } catch (err) {
    console.warn("[IntegrationLog] write failed:", err.message);
    return false;
  }
}

export async function listIntegrationLogs({ limit = 15, env = process.env, client = null } = {}) {
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 15));
  if (!client) {
    if (env.NODE_ENV === "test") return [];
    const sb = supabaseEnv(env);
    if (!sb) return [];
    client = createPostgrest(sb);
  }
  try {
    const rows = await client(
      `integration_logs?select=id,created_at,channel,action,status,target,summary,external_url&order=created_at.desc&limit=${safeLimit}`
    );
    return Array.isArray(rows) ? rows : [];
  } catch (err) {
    console.warn("[IntegrationLog] read failed:", err.message);
    return [];
  }
}
