import { useRef, useEffect } from "react";
import logoSCP5 from "../assets/iconos/LogoSCP5.png";
import { APP_CONFIG } from "../config/app";

export default function LogPanel({ msgs }) {
  const ref = useRef(null);

  // Auto-scroll al último mensaje cuando llega uno nuevo
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [msgs]);

  return (
    <div
      style={{
        position: "fixed",
        top: 96,
        right: 24,
        width: 450,
        maxHeight: 420,
        overflowY: "auto",
        background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
        border: "1px solid #1a1a1a",
        borderTop: "2px solid #dc2626",
        borderRadius: 0,
        padding: "20px 24px",
        zIndex: 1200,
        boxShadow: "0 8px 40px rgba(0,0,0,0.9)",
      }}
      ref={ref}
    >
      {/* Encabezado del panel */}
      <div
        style={{
          color: "#ffffff",
          fontWeight: 800,
          fontSize: 10,
          marginBottom: 12,
          letterSpacing: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "'Inter', system-ui, sans-serif",
          textTransform: "uppercase",
          borderBottom: "1px solid #1a1a1a",
          paddingBottom: 8,
          gap: 8,
        }}
      >
        <img src={logoSCP5} alt={APP_CONFIG.title} style={{ width: 60, height: "auto" }} />
        <span style={{ fontSize: 18, fontWeight: 900, marginBottom: -5 }}>{APP_CONFIG.title}</span>
        <span style={{ fontSize: 10, fontWeight: 500, opacity: 0.7 }}>{APP_CONFIG.subtitle}</span>
        <span style={{ marginTop: 10, fontSize: 10, fontWeight: 800 }}>{APP_CONFIG.systemName}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#10b981",
              display: "inline-block",
              boxShadow: "0 0 8px #10b981",
              animation: "logBlink 2s infinite",
            }}
          />
          <span style={{ color: "#10b981", fontSize: 8, fontFamily: "monospace", fontWeight: 700 }}>
            {APP_CONFIG.logStatus}
          </span>
        </div>
      </div>

      {/* Lista de mensajes en tiempo real */}
      {msgs.length === 0 && (
        <div
          style={{
            color: "#333333",
            fontSize: 11,
            fontFamily: "monospace",
            textAlign: "center",
            padding: "16px 0",
            letterSpacing: 1,
          }}
        >
          {APP_CONFIG.waitingText}
        </div>
      )}

      {msgs.slice(-20).map((m, i) => (
        <div
          key={`${m.t}-${i}`}
          style={{
            display: "flex",
            gap: 12,
            padding: "8px 0",
            borderBottom: "1px solid rgba(255,255,255,0.03)",
            alignItems: "flex-start",
            animation: "logFadeIn 0.3s ease-out",
          }}
        >
          <span
            style={{
              color: "#444444",
              fontSize: 10,
              minWidth: 64,
              fontFamily: "monospace",
              flexShrink: 0,
              fontWeight: 700,
            }}
          >
            {m.t}
          </span>
          <span
            style={{
              color: m.c || "#999999",
              fontSize: 12,
              lineHeight: 1.6,
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 500,
            }}
          >
            {m.x}
          </span>
        </div>
      ))}

      <style>{`
        @keyframes logBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes logFadeIn {
          from { opacity: 0; transform: translateX(8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
