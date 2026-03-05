/**
 * UnitModal — Panel lateral de información al hacer clic en un marcador.
 *
 * Se muestra en la esquina inferior izquierda del mapa, sin bloquear la vista
 * ni el movimiento de los iconos. No tiene backdrop oscuro.
 *
 * Props:
 *   data    — { type, label, status, statusColor, rows[], video }
 *   onClose — () => void
 */

const FONT = "'Rajdhani', 'Share Tech Mono', monospace";

const TYPE_PALETTE = {
  patrulla:   { accent: "#3b82f6", dim: "#1d4ed8",  glow: "#3b82f633", label: "UNIDAD POLICIAL" },
  drone:      { accent: "#a78bfa", dim: "#6d28d9",  glow: "#a78bfa33", label: "DRONE DE VIGILANCIA" },
  lpr:        { accent: "#22d3ee", dim: "#0e7490",  glow: "#22d3ee33", label: "CAMARA LPR" },
  reten:      { accent: "#ef4444", dim: "#b91c1c",  glow: "#ef444433", label: "RETEN VEHICULAR" },
  ciudadano:  { accent: "#fbbf24", dim: "#b45309",  glow: "#fbbf2433", label: "REPORTE CIUDADANO" },
  delegacion: { accent: "#dc2626", dim: "#991b1b",  glow: "#dc262633", label: "CENTRO DE MANDO C5" },
  vehiculo:   { accent: "#f97316", dim: "#c2410c",  glow: "#f9731633", label: "VEHICULO EN ALERTA" },
  alarma:     { accent: "#f43f5e", dim: "#be123c",  glow: "#f43f5e33", label: "ALARMA VECINAL" },
  generic:    { accent: "#94a3b8", dim: "#334155",  glow: "#94a3b833", label: "UNIDAD SCP" },
};

export default function UnitModal({ data, onClose }) {
  if (!data) return null;

  const type    = data.type || "generic";
  const palette = TYPE_PALETTE[type] || TYPE_PALETTE.generic;
  const videoId = data.video || null;

  const panelW = videoId ? 360 : 300;

  return (
    <>
      <div style={{
        position: "fixed",
        bottom: 16,
        left: 16,
        zIndex: 2500,
        width: panelW,
        maxWidth: "calc(100vw - 32px)",
        maxHeight: "calc(100vh - 120px)",
        overflowY: "auto",
        background: "linear-gradient(170deg, rgba(6,10,20,0.96) 0%, rgba(3,5,8,0.98) 100%)",
        border: `1px solid ${palette.dim}55`,
        borderLeft: `3px solid ${palette.accent}`,
        boxShadow: `
          0 0 0 1px rgba(0,0,0,0.8),
          0 8px 32px rgba(0,0,0,0.7),
          0 0 30px ${palette.glow}
        `,
        fontFamily: FONT,
        animation: "umSlideLeft 0.2s cubic-bezier(0.175,0.885,0.32,1.275) both",
        pointerEvents: "auto",
      }}>

        {/* ── Header strip ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px 7px",
          borderBottom: `1px solid ${palette.dim}33`,
          background: `linear-gradient(90deg, ${palette.dim}18 0%, transparent 60%)`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 3, height: 18,
              background: `linear-gradient(180deg, ${palette.accent}, ${palette.dim})`,
              boxShadow: `0 0 6px ${palette.accent}88`,
            }} />
            <div>
              <div style={{
                fontSize: 7, fontWeight: 700, letterSpacing: 2,
                color: palette.accent, textTransform: "uppercase", lineHeight: 1,
                opacity: 0.85,
              }}>
                {palette.label}
              </div>
              <div style={{
                fontSize: 12, fontWeight: 800, letterSpacing: 1.2,
                color: "#e2e8f0", textTransform: "uppercase", marginTop: 2,
              }}>
                {data.label || "UNIDAD"}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.04)", border: `1px solid ${palette.dim}33`,
              cursor: "pointer", color: "#4b5563", fontSize: 14, lineHeight: 1,
              padding: "3px 7px", fontFamily: FONT, transition: "all 0.15s",
              borderRadius: 2,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "#dc2626";
              e.currentTarget.style.borderColor = "#dc262666";
              e.currentTarget.style.background = "rgba(220,38,38,0.08)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "#4b5563";
              e.currentTarget.style.borderColor = `${palette.dim}33`;
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Video feed ── */}
        {videoId && (
          <div style={{ position: "relative", background: "#000" }}>
            {/* Scan line overlay */}
            <div style={{
              position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
              background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
            }} />
            {/* Corner brackets */}
            {["tl","tr","bl","br"].map(c => (
              <div key={c} style={{
                position: "absolute", zIndex: 2, pointerEvents: "none",
                width: 12, height: 12,
                top:    c.startsWith("t") ? 4 : undefined,
                bottom: c.startsWith("b") ? 4 : undefined,
                left:   c.endsWith("l")   ? 4 : undefined,
                right:  c.endsWith("r")   ? 4 : undefined,
                borderTop:    c.startsWith("t") ? `2px solid ${palette.accent}` : "none",
                borderBottom: c.startsWith("b") ? `2px solid ${palette.accent}` : "none",
                borderLeft:   c.endsWith("l")   ? `2px solid ${palette.accent}` : "none",
                borderRight:  c.endsWith("r")   ? `2px solid ${palette.accent}` : "none",
              }} />
            ))}
            {/* LIVE badge */}
            <div style={{
              position: "absolute", top: 6, left: 6, zIndex: 3,
              display: "flex", alignItems: "center", gap: 4,
              background: "rgba(220,38,38,0.9)", color: "#fff",
              fontSize: 7, fontWeight: 900, letterSpacing: 2,
              padding: "2px 6px 2px 5px", fontFamily: FONT,
              boxShadow: "0 0 10px rgba(220,38,38,0.5)",
              animation: "umLiveBlink 1.2s ease infinite alternate",
            }}>
              <span style={{
                width: 5, height: 5, borderRadius: "50%",
                background: "#fff", display: "inline-block",
                animation: "umLiveDot 0.8s ease infinite alternate",
              }} />
              EN VIVO
            </div>
            {/* Timestamp */}
            <div style={{
              position: "absolute", bottom: 6, right: 6, zIndex: 3,
              background: "rgba(0,0,0,0.7)", color: "#94a3b8",
              fontSize: 8, fontWeight: 600, letterSpacing: 1,
              padding: "1px 5px", fontFamily: FONT,
            }}>
              {new Date().toLocaleTimeString("es-MX", { hour12: false })} HRS
            </div>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{
                width: "100%",
                height: 180,
                border: "none",
                display: "block",
              }}
              title="Feed en vivo"
            />
          </div>
        )}

        {/* ── Status row ── */}
        {data.status && (
          <div style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "6px 12px",
            borderBottom: `1px solid ${palette.dim}22`,
            background: `linear-gradient(90deg, ${(data.statusColor || palette.accent)}0a 0%, transparent 100%)`,
          }}>
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: data.statusColor || palette.accent,
              boxShadow: `0 0 8px ${data.statusColor || palette.accent}`,
              flexShrink: 0,
              animation: "umStatusPulse 1.5s ease infinite",
            }} />
            <span style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 1.2,
              color: data.statusColor || palette.accent,
              textTransform: "uppercase",
            }}>
              {data.status}
            </span>
          </div>
        )}

        {/* ── Data rows ── */}
        {data.rows && data.rows.length > 0 && (
          <div style={{ padding: "6px 0 3px" }}>
            {data.rows.map((row, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "baseline",
                gap: 6,
                padding: "2px 12px",
                borderBottom: i < data.rows.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span style={{
                  fontSize: 7, fontWeight: 700, letterSpacing: 1.2,
                  color: "#4b5563", textTransform: "uppercase",
                  whiteSpace: "nowrap", minWidth: 72, flexShrink: 0,
                }}>
                  {row.label}
                </span>
                <span style={{
                  fontSize: 10, fontWeight: 600, letterSpacing: 0.3,
                  color: "#cbd5e1",
                }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* ── Footer ── */}
        <div style={{
          padding: "4px 12px",
          borderTop: `1px solid ${palette.dim}22`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(0,0,0,0.3)",
        }}>
          <span style={{
            fontSize: 7, color: "#1f2937", letterSpacing: 1.2,
            fontWeight: 700, textTransform: "uppercase",
          }}>
            SCP PUEBLA — C5
          </span>
          <span style={{
            fontSize: 7, color: "#1f2937", letterSpacing: 1,
            fontWeight: 600, fontFamily: "monospace",
          }}>
            {new Date().toLocaleTimeString("es-MX", { hour12: false })}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes umSlideLeft {
          from { opacity: 0; transform: translateX(-20px) scale(0.96); }
          to   { opacity: 1; transform: translateX(0)     scale(1);    }
        }
        @keyframes umLiveBlink {
          from { opacity: 1; }
          to   { opacity: 0.6; }
        }
        @keyframes umLiveDot {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0.3; transform: scale(0.7); }
        }
        @keyframes umStatusPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.5; transform: scale(0.85); }
        }
      `}</style>
    </>
  );
}
