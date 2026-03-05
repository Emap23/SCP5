import logoOjo from "../assets/iconos/Logo_Ojo.png";
import { APP_CONFIG } from "../config/app";

export default function WelcomeScreen() {
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        zIndex: 1200,
        pointerEvents: "none",
        textAlign: "center",
      }}
    >
      <div
        style={{
          background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
          border: "1px solid #1a1a1a",
          borderTop: "3px solid #dc2626",
          borderRadius: 0,
          padding: "48px 64px",
          boxShadow: "0 20px 80px rgba(0,0,0,.95)",
          minWidth: 500,
        }}
      >
        {/* Logo SCP-05 */}
        <div
          style={{
            width: 100,
            height: 100,
            margin: "0 auto 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={logoOjo}
            alt={APP_CONFIG.title}
            style={{ width: 90, height: 90, objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            color: "#ffffff",
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 6,
            marginBottom: 8,
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          {APP_CONFIG.title}
        </div>

        <div
          style={{
            color: "#666666",
            fontSize: 11,
            letterSpacing: 2,
            marginBottom: 32,
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          {APP_CONFIG.subtitle}
        </div>

        <div
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, transparent 0%, #333 50%, transparent 100%)",
            marginBottom: 24,
          }}
        />

        <div
          style={{
            color: "#999999",
            fontSize: 13,
            fontFamily: "'Inter', system-ui, sans-serif",
            lineHeight: 1.8,
            fontWeight: 500,
          }}
        >
          {APP_CONFIG.description}
          <br />
          <span style={{ color: "#666666", fontSize: 12 }}>
            {APP_CONFIG.location}
          </span>
        </div>

        <div
          style={{
            marginTop: 32,
            padding: "12px 24px",
            background: "rgba(220, 38, 38, 0.1)",
            border: "1px solid rgba(220, 38, 38, 0.3)",
            color: "#dc2626",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          {APP_CONFIG.welcomeInstruction}
        </div>
      </div>
    </div>
  );
}
