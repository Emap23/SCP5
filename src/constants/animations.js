// Velocidades de animación en milisegundos por punto
// Con RAF: duración total = vel × (puntos - 1) = vel × 29 para rutas de 30 pts
export const ANIMATION_SPEEDS = {
  // Patrulla: 30 puntos × 220ms = ~6.4s
  PATRULLA: 220,

  // Drone: 30 puntos × 120ms = ~3.5s
  DRONE: 120,

  // Vehículo robado: 30 puntos × 300ms = ~9s
  VEHICULO: 300,

  // Patrulla interceptando: igual que patrulla
  INTERCEPTA: 220,
};

// Tiempos de espera para eventos en milisegundos
export const EVENT_DELAYS = {
  // Alarma Vecinal
  ALARMA_RECIBIDA:    2000,
  PATRULLA_DESPACHADA: 3000,
  PATRULLA_START:      500,
  DRONE_DESPACHADO:    3000,
  DRONE_START:         500,
  CICLO_COMPLETADO:   20000,

  // LPR / Vehículo Robado
  LPR_ALERTA:              1500,
  VEHICULO_MOVIMIENTO:     3000,
  LPR_CONFIRMACION:        6000,
  PATRULLA2_DESPACHADA:    5000,
  PATRULLA2_START:          500,
  RETEN_DESPLEGADO:        10000,
  VEHICULO_DETENIDO:       18000,
  CICLO_COMPLETADO_FOTOMULTA: 22000,
};

// Colores para las rutas - Esquema diferenciado por tipo
export const ROUTE_COLORS = {
  PATRULLA:  "#dc2626",   // Rojo institucional   — patrulla
  DRONE:     "#10b981",   // Verde                — drone
  VEHICULO:  "#f59e0b",   // Ámbar/naranja        — vehículo robado
  INTERCEPTA:"#3b82f6",   // Azul                 — intercepción
};
