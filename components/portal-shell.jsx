// Shared header + notices for the signed-in pages (/cta, /mentor, /admin).
import Link from "next/link";
import { formatOkNotice, errorText } from "../lib/cta/messages";
import { getAuthConfig, isDemoAuthEnabled } from "../lib/admin-auth";
import { MinervaMonogramMark } from "./minerva-logo";
import { PageRibbonBackdrop } from "./brand-ribbons";
import { SupergraphicBackdrop } from "./supergraphic-backdrop";
import { PortalDockHeader } from "./portal-dock-header";
import { BrandThemeTrigger } from "./brand-theme-trigger";
import { PortalNoticeBar } from "./portal-notice-bar";
import { PortalNavProgress } from "./portal-nav-progress";
import { AccountMenu } from "./account-menu";
import { MobileNavMenu } from "./mobile-nav-menu";

export function PortalShell({
  kicker,
  title,
  subtitle,
  email,
  links = [],
  activeHref,
  headerAction,
  params,
  logoutNext = "/",
  supergraphic = true,
  children,
}) {
  const okFull = formatOkNotice(params?.ok, params);
  const err = params?.e !== undefined ? errorText(params.e) : null;

  const routeKey = `${activeHref || ""}:${params?.days || ""}:${params?.ok || ""}:${params?.e || ""}:${params?.lok || ""}:${params?.le || ""}`;
  const mobileNavItems = links.map((l) => ({
    key: l.href,
    label: l.label,
    href: l.href,
    active: Boolean(activeHref && l.href === activeHref),
  }));

  return (
    <div className={`portal-root${supergraphic ? " has-supergraphic" : ""}`}>
      <PortalNavProgress routeKey={routeKey} />
      {supergraphic ? (
        <SupergraphicBackdrop className="is-admin" />
      ) : (
        <>
          <div className="surface-dot-grid" aria-hidden="true" />
          <PageRibbonBackdrop variant="scroll" />
        </>
      )}

      <div className={`portal-shell${!email ? " is-gate" : ""}`}>
        <PortalDockHeader className={links.length > 0 ? "has-mobile-menu" : ""}>
          <div className="portal-dock-left">
            <BrandThemeTrigger className="brand-wrapper portal-brand-link" />
          </div>

          <span className="island-divider" aria-hidden="true" />

          <div className="portal-dock-right">
            {links.length > 0 && (
              <nav className="portal-nav" aria-label="Portal navigation">
                {links.map((l) => {
                  const isActive = activeHref && l.href === activeHref;
                  return (
                    <Link
                      key={l.href}
                      className={`portal-nav-link${isActive ? " is-active" : ""}`}
                      href={l.href}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </nav>
            )}

            {links.length > 0 && <span className="portal-actions-divider" aria-hidden="true" />}

            <div className="portal-topbar-actions">
              {mobileNavItems.length > 0 && <MobileNavMenu items={mobileNavItems} />}
              {email && <AccountMenu email={email} logoutNext={logoutNext} />}
            </div>
          </div>
        </PortalDockHeader>

        <div className="portal-body-stage">
          <section className="portal-hero-head">
            <div>
              {kicker && <span className="portal-hero-kicker">{kicker}</span>}
              <h1 className="portal-hero-title">{title}</h1>
              {subtitle && <p className="portal-subtitle">{subtitle}</p>}
            </div>
            {headerAction && <div className="portal-head-action">{headerAction}</div>}
          </section>

          <PortalNoticeBar okMessage={okFull} errMessage={err} />

          <main className="portal-main">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function SignInCard({ title, text, next, demoAuthEnabled, oauthEnabled }) {
  const cfg = getAuthConfig();
  const showDemo = typeof demoAuthEnabled === "boolean" ? demoAuthEnabled : isDemoAuthEnabled();
  const showOauth = typeof oauthEnabled === "boolean" ? oauthEnabled : Boolean(cfg?.oauthEnabled);
  return (
    <div className="portal-gate-card">
      <div className="portal-gate-emblem-wrap">
        <MinervaMonogramMark size={76} className="portal-gate-emblem-svg" />
      </div>
      <h2 className="portal-gate-title">{title}</h2>
      <div className="portal-gate-body">
        <p>{text}</p>
        {showOauth && (
          <a className="portal-btn portal-btn-primary" href={`/api/auth/login?next=${encodeURIComponent(next)}`}>
            Sign in with Google
          </a>
        )}
        {showDemo && (
          <div className="portal-demo-actions" style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginTop: showOauth ? "12px" : "4px" }}>
            <form method="post" action="/api/auth/demo">
              <input type="hidden" name="role" value="lead" />
              <input type="hidden" name="next" value={next} />
              <button type="submit" className={`portal-btn ${showOauth ? "portal-btn-secondary" : "portal-btn-primary"}`}>
                Demo: Team Leader &amp; Admin
              </button>
            </form>
            <form method="post" action="/api/auth/demo">
              <input type="hidden" name="role" value="member" />
              <input type="hidden" name="next" value={next} />
              <button type="submit" className="portal-btn portal-btn-secondary">
                Demo: Creative Member
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export function NoticeCard({ title, children }) {
  return (
    <div className="portal-gate-card">
      <div className="portal-gate-emblem-wrap">
        <MinervaMonogramMark size={76} className="portal-gate-emblem-svg" />
      </div>
      <h2 className="portal-gate-title">{title}</h2>
      <div className="portal-gate-body">{children}</div>
    </div>
  );
}
