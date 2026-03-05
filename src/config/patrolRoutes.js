/**
 * Configuración de rutas de patrullaje.
 *
 * Este archivo define:
 *   - Rutas de patrullaje para drones (waypoints que recorren en bucle)
 *   - Rutas de patrullaje para LPR Móvil
 *   - Posiciones de unidades permanentes en el mapa (LPR fijos, patrullas, oficiales)
 *
 * Para modificar las rutas basta con editar los arrays de waypoints.
 * Los drones volarán en línea recta entre waypoints.
 * Los LPR Móvil usarán OSRM para seguir calles reales.
 */

// ── YouTube video ID para feeds en vivo ──────────────────────────────────────
// Se usa el mismo video para todas las unidades con cámara (simulado)
export const YOUTUBE_VIDEO_ID = "e0vELLv3t_Y";

// ── Rutas de patrullaje de Drones ─────────────────────────────────────────────
// Cada drone tiene un array de waypoints [lat, lng] que recorre en bucle.
// El drone vuela en línea recta entre cada par de puntos.
export const DRONE_PATROL_ROUTES = {
  "C5-D01": {
    waypoints: [
      [19.04610, -98.20280],  // Base C5
      [19.04780, -98.20490],  // Norte — Av. Reforma
      [19.04950, -98.20300],  // NE — Calle 16 de Septiembre
      [19.04850, -98.19950],  // Este — Boulevard 5 de Mayo
      [19.04620, -98.19800],  // SE — Zona centro
      [19.04400, -98.20100],  // Sur — Av. 3 Poniente
      [19.04610, -98.20280],  // Regreso a base
    ],
    speed: 100,               // ms por punto interpolado
    color: "#a78bfa",         // Color de la ruta en mapa
    rangeRadius: 250,         // Radio de cobertura en metros
    rangeColor: "rgba(167, 139, 250, 0.12)", // Color del área de cobertura
  },
  "C5-D02": {
    waypoints: [
      [19.04800, -98.20050],  // Base C5
      [19.04950, -98.20650],  // Noroeste
      [19.04650, -98.20850],  // Oeste — zona poniente
      [19.04350, -98.20700],  // Suroeste
      [19.04200, -98.20400],  // Sur
      [19.04450, -98.20150],  // Centro
      [19.04800, -98.20050],  // Regreso a base
    ],
    speed: 110,
    color: "#c084fc",
    rangeRadius: 250,
    rangeColor: "rgba(192, 132, 252, 0.12)",
  },
};

// ── Rutas de patrullaje de LPR Móviles ────────────────────────────────────────
// Cada LPR Móvil recorre calles reales (OSRM) en bucle.
// Las rutas están separadas geográficamente para evitar aglomeración de iconos.
export const LPR_MOVIL_PATROLS = [
  {
    id: "LPR-MOV-01",
    nombre: "LPR Móvil Alpha",
    waypoints: [
      [19.04950, -98.19750],  // NE — Blvd. Héroes del 5 de Mayo
      [19.04750, -98.19550],  // Este — zona oriente
      [19.04500, -98.19700],  // SE — Av. 3 Oriente
      [19.04700, -98.19900],  // Regreso norte
      [19.04950, -98.19750],  // Cierre de bucle
    ],
    speed: 250,
    color: "#0ea5e9",
    rangeRadius: 180,
    rangeColor: "rgba(14, 165, 233, 0.10)",
  },
  {
    id: "LPR-MOV-02",
    nombre: "LPR Móvil Bravo",
    waypoints: [
      [19.04050, -98.20850],  // SO — Av. 11 Poniente
      [19.04250, -98.21050],  // Oeste — zona poniente
      [19.04450, -98.20900],  // NO — Calle 3 Norte
      [19.04200, -98.20700],  // Regreso sur
      [19.04050, -98.20850],  // Cierre de bucle
    ],
    speed: 280,
    color: "#06b6d4",
    rangeRadius: 180,
    rangeColor: "rgba(6, 182, 212, 0.10)",
  },
];

// ── Posiciones de LPR Fijos ───────────────────────────────────────────────────
export const LPR_FIJOS = [
  {
    id: "LPR-F01",
    nombre: "LPR Fijo — Blvd. 5 de Mayo",
    coords: [19.04420, -98.20720],
    vialidad: "Boulevard 5 de Mayo",
    rangeRadius: 150,
    rangeColor: "rgba(8, 145, 178, 0.12)",
  },
  {
    id: "LPR-F02",
    nombre: "LPR Fijo — Av. Reforma",
    coords: [19.04750, -98.20200],
    vialidad: "Avenida Reforma",
    rangeRadius: 150,
    rangeColor: "rgba(8, 145, 178, 0.12)",
  },
];

// ── Posiciones de Oficiales / Patrullas en servicio ──────────────────────────
// Unidades estáticas que aparecen en el mapa con rango de acción.
export const OFICIALES_EN_SERVICIO = [
  {
    id: "OF-01",
    nombre: "Oficial Torres",
    coords: [19.04520, -98.20110],
    sector: "Sector Centro-Norte",
    rangeRadius: 200,
    rangeColor: "rgba(59, 130, 246, 0.10)",
  },
  {
    id: "OF-02",
    nombre: "Oficial Ramírez",
    coords: [19.04180, -98.20650],
    sector: "Sector Poniente",
    rangeRadius: 200,
    rangeColor: "rgba(59, 130, 246, 0.10)",
  },
];

// ── Patrullas en servicio (estáticas en el mapa con rango) ──────────────────
export const PATRULLAS_EN_SERVICIO = [
  {
    id: "PAT-01",
    nombre: "Patrulla SCP-01",
    coords: [19.04520, -98.20110],
    sector: "Sector Centro",
    rangeRadius: 300,
    rangeColor: "rgba(220, 38, 38, 0.08)",
  },
  {
    id: "PAT-02",
    nombre: "Patrulla INT-02",
    coords: [19.04180, -98.20650],
    sector: "Sector Poniente",
    rangeRadius: 300,
    rangeColor: "rgba(220, 38, 38, 0.08)",
  },
];
