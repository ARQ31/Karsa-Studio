import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  DEMO_ACCOUNTS,
  SESSION_COOKIE,
  getAuthConfig,
  isDemoAuthEnabled,
  readCookie,
  readSession,
  readUserSession,
} from "../lib/admin-auth";

const SAVED_ENV = { ...process.env };

beforeEach(() => {
  delete process.env.DEMO_AUTH_ENABLED;
  delete process.env.GOOGLE_OAUTH_CLIENT_ID;
  delete process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  delete process.env.ADMIN_EMAILS;
  delete process.env.MENTOR_EMAILS;
  process.env.ADMIN_SESSION_SECRET = "s".repeat(40);
  process.env.APP_URL = "https://karsa-demo.test";
});

afterEach(() => {
  process.env = { ...SAVED_ENV };
});

describe("Demo Auth Mode", () => {
  it("stays disabled by default and returns 404 from POST /api/auth/demo", async () => {
    expect(isDemoAuthEnabled(process.env)).toBe(false);
    expect(getAuthConfig(process.env)).toBeNull();

    const { POST } = await import("../app/api/auth/demo/route.js");
    const res = await POST(
      new Request("https://karsa-demo.test/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "lead" }),
      })
    );
    expect(res.status).toBe(404);
  });

  it("issues valid role-scoped session cookies for lead and member when DEMO_AUTH_ENABLED=true", async () => {
    process.env.DEMO_AUTH_ENABLED = "true";
    const cfg = getAuthConfig(process.env);
    expect(cfg).not.toBeNull();
    expect(cfg.demoEnabled).toBe(true);
    expect(cfg.oauthEnabled).toBe(false);
    expect(cfg.adminEmails.has(DEMO_ACCOUNTS.lead.email)).toBe(true);

    const { POST } = await import("../app/api/auth/demo/route.js");

    const leadRes = await POST(
      new Request("https://karsa-demo.test/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "lead", next: "https://evil.example" }),
      })
    );
    expect(leadRes.status).toBe(200);
    const leadJson = await leadRes.json();
    expect(leadJson).toMatchObject({
      ok: true,
      email: DEMO_ACCOUNTS.lead.email,
      role: "lead",
      next: "/admin",
    });
    const leadCookie = leadRes.headers.get("set-cookie");
    const leadToken = readCookie(new Request("https://karsa-demo.test", { headers: { cookie: leadCookie } }), SESSION_COOKIE);
    expect(readSession(cfg, leadToken)).toEqual({ email: DEMO_ACCOUNTS.lead.email });

    const memberRes = await POST(
      new Request("https://karsa-demo.test/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "member", next: "/cta" }),
      })
    );
    expect(memberRes.status).toBe(200);
    const memberCookie = memberRes.headers.get("set-cookie");
    const memberToken = readCookie(new Request("https://karsa-demo.test", { headers: { cookie: memberCookie } }), SESSION_COOKIE);
    expect(readUserSession(cfg, memberToken)).toEqual({ email: DEMO_ACCOUNTS.member.email });
    expect(readSession(cfg, memberToken)).toBeNull();
  });

  it("validates demo email/password and rejects wrong password with 401", async () => {
    process.env.DEMO_AUTH_ENABLED = "true";
    const { POST } = await import("../app/api/auth/demo/route.js");

    const okRes = await POST(
      new Request("https://karsa-demo.test/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: DEMO_ACCOUNTS.member.email,
          password: DEMO_ACCOUNTS.member.password,
          next: "/cta",
        }),
      })
    );
    expect(okRes.status).toBe(200);

    const badRes = await POST(
      new Request("https://karsa-demo.test/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: DEMO_ACCOUNTS.lead.email,
          password: "wrong-password",
        }),
      })
    );
    expect(badRes.status).toBe(401);
  });

  it("supports HTML form POST redirecting safely to next path", async () => {
    process.env.DEMO_AUTH_ENABLED = "true";
    const { POST } = await import("../app/api/auth/demo/route.js");

    const fd = new URLSearchParams({ role: "lead", next: "/mentor" });
    const res = await POST(
      new Request("https://karsa-demo.test/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", accept: "text/html" },
        body: fd.toString(),
      })
    );
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("https://karsa-demo.test/mentor");
    expect(res.headers.get("set-cookie")).toContain(`${SESSION_COOKIE}=`);
  });
});
