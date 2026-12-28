import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  DEMO_ACCOUNTS,
  SESSION_COOKIE,
  SESSION_TTL_SEC,
  cookieOptions,
  createSession,
  getAuthConfig,
  isDemoAuthEnabled,
  safeNext,
} from "../../../../lib/admin-auth";
import { getClientIp, rateLimit } from "../../../../lib/rate-limit";

export const dynamic = "force-dynamic";

function safeMatch(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && timingSafeEqual(x, y);
}

async function readBody(request) {
  const ct = String(request.headers.get("content-type") || "").toLowerCase();
  if (ct.includes("application/json")) {
    const json = await request.json().catch(() => null);
    return { isJson: true, data: json && typeof json === "object" ? json : {} };
  }
  if (ct.includes("application/x-www-form-urlencoded") || ct.includes("multipart/form-data")) {
    const fd = await request.formData().catch(() => null);
    const data = {};
    if (fd) {
      for (const [k, v] of fd.entries()) {
        if (typeof v === "string") data[k] = v;
      }
    }
    return { isJson: false, data };
  }
  return { isJson: true, data: {} };
}

function resolveAccount({ role, email, password }) {
  const r = String(role || "").trim().toLowerCase();
  if (r === "member" || r === "lead") return DEMO_ACCOUNTS[r];

  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");
  if (!cleanEmail || !cleanPass) return null;

  for (const acc of Object.values(DEMO_ACCOUNTS)) {
    if (safeMatch(cleanEmail, acc.email) && safeMatch(cleanPass, acc.password)) {
      return acc;
    }
  }
  return null;
}

export async function POST(request) {
  if (!isDemoAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const limit = await rateLimit(`demo-auth:${getClientIp(request)}`, { limit: 30 });
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const cfg = getAuthConfig();
  if (!cfg) {
    return NextResponse.json(
      { error: "Demo auth requires ADMIN_SESSION_SECRET (min 32 characters)." },
      { status: 503 }
    );
  }

  const { isJson, data } = await readBody(request);
  const account = resolveAccount(data);
  if (!account) {
    return NextResponse.json({ error: "Invalid demo credentials." }, { status: 401 });
  }

  const next = safeNext(String(data.next || "").trim());
  const sessionToken = createSession(cfg, account.email);
  const wantsJson = isJson || String(request.headers.get("accept") || "").includes("application/json");

  const res = wantsJson
    ? NextResponse.json(
        { ok: true, email: account.email, role: account.role, name: account.name, next },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      )
    : NextResponse.redirect(new URL(next, cfg.appUrl), 303);

  res.cookies.set(SESSION_COOKIE, sessionToken, cookieOptions(cfg, SESSION_TTL_SEC));
  return res;
}
