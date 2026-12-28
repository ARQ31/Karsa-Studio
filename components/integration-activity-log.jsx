// Compact server-rendered activity feed showing live external sandbox calls
// (Telegram, Gmail, Google Calendar, Google Docs, Google Drive) for judges.
const WIB_FMT = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

function fmtTime(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "-" : `${WIB_FMT.format(d)} WIB`;
}

const STATUS_STYLE = {
  sent: { background: "rgba(0, 193, 110, 0.14)", color: "#0b8751" },
  synced: { background: "rgba(3, 126, 243, 0.14)", color: "#0b5db8" },
  failed: { background: "rgba(248, 90, 64, 0.14)", color: "#b93822" },
  skipped: { background: "rgba(100, 116, 139, 0.16)", color: "#475569" },
};

export function IntegrationActivityLog({ logs = [], driveFolderId = "", telegramBotUsername = "" }) {
  const cleanDriveId = String(driveFolderId || "").trim();
  const cleanBot = String(telegramBotUsername || "").trim().replace(/^@/, "");
  const items = Array.isArray(logs) ? logs : [];

  return (
    <section className="portal-card" aria-labelledby="integration-log-title" style={{ marginTop: "20px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
        <div>
          <h2 id="integration-log-title" style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700 }}>
            Integration Activity Log
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: "0.85rem", opacity: 0.78 }}>
            Live sandbox executions across Telegram, Gmail, Google Calendar, Google Docs, and Google Drive.
          </p>
        </div>
        {(cleanDriveId || cleanBot) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {cleanDriveId && (
              <a
                className="portal-btn portal-btn-secondary"
                href={`https://drive.google.com/drive/folders/${encodeURIComponent(cleanDriveId)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Sandbox Drive
              </a>
            )}
            {cleanBot && (
              <a
                className="portal-btn portal-btn-secondary"
                href={`https://t.me/${encodeURIComponent(cleanBot)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{cleanBot}
              </a>
            )}
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <p style={{ margin: 0, fontSize: "0.88rem", opacity: 0.72 }}>
          No external integration events recorded yet.
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="portal-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.84rem" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "8px" }}>Time (WIB)</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Channel</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Status</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Summary</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Target</th>
                <th style={{ textAlign: "left", padding: "8px" }}>Link</th>
              </tr>
            </thead>
            <tbody>
              {items.map((row) => {
                const badgeStyle = STATUS_STYLE[row.status] || STATUS_STYLE.skipped;
                return (
                  <tr key={row.id || `${row.channel}-${row.created_at}-${row.action}`}>
                    <td style={{ padding: "8px", whiteSpace: "nowrap" }}>{fmtTime(row.created_at)}</td>
                    <td style={{ padding: "8px", fontWeight: 700, textTransform: "uppercase" }}>{row.channel}</td>
                    <td style={{ padding: "8px" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "2px 8px",
                          borderRadius: "999px",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          ...badgeStyle,
                        }}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td style={{ padding: "8px" }}>{row.summary}</td>
                    <td style={{ padding: "8px", whiteSpace: "nowrap", opacity: 0.8 }}>{row.target || "-"}</td>
                    <td style={{ padding: "8px", whiteSpace: "nowrap" }}>
                      {typeof row.external_url === "string" && row.external_url.startsWith("https://") ? (
                        <a href={row.external_url} target="_blank" rel="noopener noreferrer">
                          Open
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
