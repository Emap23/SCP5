import { useEffect, useState } from "react";
import ojito from "../assets/iconos/Ojito.png";
import pupila from "../assets/iconos/Pupila.png";
import { APP_CONFIG } from "../config/app";
import "../styles/Preloader.css";

// Generado una sola vez por carga de página
const SESSION_ID = `${APP_CONFIG.sessionPrefix}-${String(Date.now()).slice(-4)}`;

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState(APP_CONFIG.preloaderTexts[0]);

  useEffect(() => {
    const texts = APP_CONFIG.preloaderTexts;
    let currentProgress = 0;
    let textIndex = 0;

    const progressInterval = setInterval(() => {
      currentProgress += Math.random() * 12 + 4;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        setTimeout(() => onComplete?.(), 800);
      }
      setProgress(currentProgress);

      const newTextIndex = Math.min(
        Math.floor((currentProgress / 100) * texts.length),
        texts.length - 1
      );
      if (newTextIndex !== textIndex) {
        textIndex = newTextIndex;
        setLoadingText(texts[textIndex]);
      }
    }, 350);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="preloader-security">
      {/* Grid de fondo animado */}
      <div className="security-grid" />

      {/* Línea de escaneo */}
      <div className="scan-line" />

      <div className="preloader-security-content">
        {/* Logo institucional: ojito gira, pupila fija centrada */}
        <div className="security-logo">
          {/* Ojito: gira */}
          <img
            src={ojito}
            alt={APP_CONFIG.title}
            style={{
              width: 120,
              height: 120,
              objectFit: "contain",
              filter: "drop-shadow(0 0 20px rgba(220,38,38,0.6))",
              animation: "targetRotate 8s linear infinite",
              display: "block",
            }}
          />
          {/* Pupila: centrada, no gira */}
          <img
            src={pupila}
            alt="pupila"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 32,
              height: 32,
              objectFit: "contain",
              pointerEvents: "none",
            }}
          />
          <div className="security-pulse" />
          <div className="security-pulse-delayed" />
        </div>

        {/* Título institucional */}
        <h1 className="security-title">{APP_CONFIG.title}</h1>
        <p className="security-subtitle">{APP_CONFIG.subtitle}</p>

        {/* Barra de progreso */}
        <div className="security-progress-container">
          <div className="security-progress-bar">
            <div
              className="security-progress-fill"
              style={{ width: `${progress}%` }}
            >
              <div className="progress-shimmer" />
            </div>
            <div className="progress-grid-overlay" />
          </div>
          <div className="security-progress-text">
            <span className="progress-percentage">{Math.floor(progress)}%</span>
            <span className="progress-label">COMPLETADO</span>
          </div>
        </div>

        {/* Texto de carga */}
        <p className="security-loading-text">
          <span className="loading-icon">▶</span>
          {loadingText}
        </p>

        {/* Indicadores de sistema */}
        <div className="security-system-indicators">
          <div className={`security-indicator ${progress > 15 ? "security-active" : ""}`}>
            <svg width="32" height="32" viewBox="0 0 32 32" className="indicator-svg">
              <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="16" cy="16" r="4" fill="currentColor" />
              <line x1="16" y1="4"  x2="16" y2="10" stroke="currentColor" strokeWidth="2" />
              <line x1="16" y1="22" x2="16" y2="28" stroke="currentColor" strokeWidth="2" />
              <line x1="4"  y1="16" x2="10" y2="16" stroke="currentColor" strokeWidth="2" />
              <line x1="22" y1="16" x2="28" y2="16" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="indicator-label">SENSORES</span>
          </div>

          <div className={`security-indicator ${progress > 35 ? "security-active" : ""}`}>
            <svg width="32" height="32" viewBox="0 0 32 32" className="indicator-svg">
              <rect x="4"  y="4"  width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="4"  y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="2" />
              <line x1="12" y1="12" x2="12" y2="28" stroke="currentColor" strokeWidth="2" />
              <line x1="20" y1="12" x2="20" y2="28" stroke="currentColor" strokeWidth="2" />
              <line x1="4"  y1="20" x2="28" y2="20" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="indicator-label">MAPAS</span>
          </div>

          <div className={`security-indicator ${progress > 55 ? "security-active" : ""}`}>
            <svg width="32" height="32" viewBox="0 0 32 32" className="indicator-svg">
              <circle cx="16" cy="10" r="2" fill="currentColor" />
              <ellipse cx="16" cy="22" rx="8" ry="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="12" y="10" width="8" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="indicator-label">PATRULLAS</span>
          </div>

          <div className={`security-indicator ${progress > 75 ? "security-active" : ""}`}>
            <svg width="32" height="32" viewBox="0 0 32 32" className="indicator-svg">
              <rect x="6" y="8"  width="20" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="16" cy="16" r="2" fill="currentColor" />
              <rect x="8" y="6" width="4" height="2" fill="currentColor" />
            </svg>
            <span className="indicator-label">LPR</span>
          </div>
        </div>

        {/* Código de sesión */}
        <div className="security-auth-code">
          <span className="auth-label">ID DE SESIÓN:</span>
          <span className="auth-code">{SESSION_ID}</span>
        </div>
      </div>
    </div>
  );
}
