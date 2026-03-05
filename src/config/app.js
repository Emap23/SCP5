/**
 * Configuración global de la aplicación SCP.
 * Modifica este archivo para personalizar textos, títulos y ajustes del mapa
 * sin necesidad de tocar los componentes.
 */
export const APP_CONFIG = {
  // ── Identidad ──────────────────────────────────────────────────────────────
  title: "SCP PUEBLA",
  subtitle: "SISTEMA DE CONTROL POLICIAL",
  description: "Sistema de visualización en tiempo real",
  location: "Centro Histórico de Puebla",
  systemName: "IDATOS",
  sessionPrefix: "C5-PUE",

  // ── Etiquetas de estado ────────────────────────────────────────────────────
  statusLabel: "SISTEMA OPERATIVO",
  logStatus: "ACTIVO — TIEMPO REAL",
  welcomeInstruction: "Seleccione un escenario para iniciar operación",
  loadingRoutesText: "Calculando rutas en calles de Puebla...",
  missionCompletedText:
    "— Operativo completado — Pulsa NUEVA MISIÓN para continuar —",
  waitingText: "— EN ESPERA DE OPERATIVO —",

  // ── Textos del preloader (en orden de aparición) ───────────────────────────
  preloaderTexts: [
    "INICIALIZANDO SISTEMA DE SEGURIDAD",
    "CARGANDO MÓDULOS DE VIGILANCIA",
    "CONECTANDO CON C5 PUEBLA",
    "SINCRONIZANDO MAPAS EN TIEMPO REAL",
    "ACTIVANDO SENSORES LPR",
    "VERIFICANDO CONEXIÓN CON CÁMARAS",
    "SISTEMA OPERATIVO",
  ],

  // ── Configuración del mapa ─────────────────────────────────────────────────
  map: {
    tileUrl: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    tileAttribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  },
};
