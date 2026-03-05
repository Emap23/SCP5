import { useState } from "react";
import ojito from "../assets/iconos/Ojito.png";
import pupila from "../assets/iconos/Pupila.png";
import { APP_CONFIG } from "../config/app";
import "../styles/Login.css";

const CREDENTIALS = { user: "admin", pass: "12345678" };

export default function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]     = useState(false);
  const [shake, setShake]     = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (usuario === CREDENTIALS.user && password === CREDENTIALS.pass) {
      setError(false);
      onLogin();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="login-security">
      <div className="security-grid" />
      <div className="scan-line" />

      <div className={`login-security-content${shake ? " login-shake" : ""}`}>

        {/* Logo: ojito estático + pupila pequeña */}
        <div className="login-logo">
          <img src={ojito} alt={APP_CONFIG.title} className="login-ojito" />
          <img src={pupila} alt="pupila" className="login-pupila" />
          <div className="security-pulse" />
          <div className="security-pulse-delayed" />
        </div>

        <h1 className="security-title">{APP_CONFIG.title}</h1>
        <p className="security-subtitle">ACCESO AL SISTEMA — AUTENTICACIÓN REQUERIDA</p>

        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <div className="login-field">
            <label className="login-label">USUARIO</label>
            <input
              className={`login-input${error ? " login-input-error" : ""}`}
              type="text"
              value={usuario}
              onChange={e => { setUsuario(e.target.value); setError(false); }}
              placeholder="Ingrese usuario"
              autoComplete="username"
              spellCheck={false}
            />
          </div>

          <div className="login-field">
            <label className="login-label">CONTRASEÑA</label>
            <input
              className={`login-input${error ? " login-input-error" : ""}`}
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(false); }}
              placeholder="Ingrese contraseña"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="login-error">
              <span className="login-error-icon">⚠</span>
              CREDENCIALES INVÁLIDAS — ACCESO DENEGADO
            </div>
          )}

          <button className="login-btn" type="submit">
            <span className="login-btn-icon">▶</span>
            AUTENTICAR
          </button>
        </form>

        <div className="security-auth-code" style={{ marginTop: 24 }}>
          <span className="auth-label">SISTEMA:</span>
          <span className="auth-code">{APP_CONFIG.subtitle}</span>
        </div>
      </div>
    </div>
  );
}
