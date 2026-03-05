import logoOjo from "../assets/iconos/Logo_Ojo.png";
import { APP_CONFIG } from "../config/app";

export default function Header({
  scenario,
  scenarios = [],
  onScenarioClick,
  onNuevaMisionClick,
  ciclo,
  disabled = false,
}) {
  const btnBase = {
    padding: "14px 28px",
    borderRadius: 4,
    fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: 12,
    letterSpacing: 1.5,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    textTransform: "uppercase",
    border: "none",
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 80,
        zIndex: 1300,
        background: "linear-gradient(180deg, #000000 0%, #0a0a0a 100%)",
        borderBottom: "1px solid #1a1a1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px",
        boxShadow: "0 4px 40px rgba(0,0,0,.9)",
      }}
    >
      {/* ── Logo + Título ─────────────────────────────────────── */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <img
          src={logoOjo}
          alt={APP_CONFIG.title}
          style={{ width: 52, height: 52, objectFit: "contain" }}
        />

        <div>
          <div
            style={{
              color: "#ffffff",
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: 4,
              fontFamily: "'Inter', system-ui, sans-serif",
              marginBottom: 4,
            }}
          >
            {APP_CONFIG.title}
          </div>
          <div
            style={{
              color: "#666666",
              fontSize: 10,
              letterSpacing: 2,
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 600,
            }}
          >
            {APP_CONFIG.subtitle}
          </div>
        </div>

        {/* Separador vertical */}
        <div
          style={{
            width: 1,
            height: 50,
            background: "linear-gradient(180deg, transparent 0%, #333 50%, transparent 100%)",
            marginLeft: 12,
          }}
        />

        {/* Indicadores de estado */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#10b981",
                boxShadow: "0 0 10px #10b981",
                animation: "statusBlink 2s infinite",
              }}
            />
            <span
              style={{
                color: "#10b981",
                fontSize: 9,
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              {APP_CONFIG.statusLabel}
            </span>
          </div>
          <div
            style={{
              color: "#666",
              fontSize: 8,
              fontFamily: "monospace",
              letterSpacing: 0.5,
            }}
          >
            {new Date().toLocaleTimeString("es-MX", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false,
            })}{" "}
            HRS
          </div>
        </div>
      </div>

      {/* ── Botones de control ────────────────────────────────── */}
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {/* Botones dinámicos por escenario */}
        {scenarios.map((s) => {
          const isActive = scenario === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onScenarioClick(s)}
              disabled={disabled}
              className="btn-scenario"
              style={{
                ...btnBase,
                background: isActive ? "#dc2626" : "#1a1a1a",
                color: isActive ? "#ffffff" : "#666666",
                opacity: disabled ? 0.5 : 1,
                boxShadow: isActive
                  ? "0 0 20px rgba(220,38,38,0.5), inset 0 1px 0 rgba(255,255,255,0.1)"
                  : "inset 0 1px 0 rgba(255,255,255,0.05)",
                transform: isActive ? "scale(1.05)" : "scale(1)",
              }}
            >
              <img
                src={s.icon}
                alt=""
                style={{ width: 22, height: 22, objectFit: "contain", verticalAlign: "middle", marginRight: 8 }}
              />
              {s.label}
            </button>
          );
        })}

        {/* Iniciar misión */}
        <button
          onClick={onNuevaMisionClick}
          disabled={disabled}
          className="btn-cta"
          style={{
            ...btnBase,
            background: disabled ? "#1a1a1a" : "#dc2626",
            color: disabled ? "#666666" : "#ffffff",
            padding: "16px 40px",
            fontSize: 13,
            boxShadow: disabled
              ? "inset 0 1px 0 rgba(255,255,255,0.05)"
              : "0 0 30px rgba(220,38,38,0.6), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}
        >
          ▶ INICIAR MISIÓN {ciclo > 0 && `#${ciclo + 1}`}
        </button>
      </div>

      <style>{`
        @keyframes statusBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        .btn-scenario:not(:disabled):not([style*="scale(1.05)"]):hover {
          transform: scale(1.05) !important;
          box-shadow: 0 4px 20px rgba(220,38,38,0.5) !important;
          background: #262626 !important;
          color: #999999 !important;
        }
        .btn-cta:not(:disabled):hover {
          transform: scale(1.08) !important;
          box-shadow: 0 6px 40px rgba(220,38,38,0.8), inset 0 1px 0 rgba(255,255,255,0.2) !important;
          background: #b91c1c !important;
        }
        .btn-scenario, .btn-cta {
          transition: all 0.4s cubic-bezier(0.68,-0.55,0.265,1.55) !important;
        }
      `}</style>
    </div>
  );
}
