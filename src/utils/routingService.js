// Servicio de routing — usa OSRM público (car, shortest geometry posible)
// La geometría viene completa (overview=full) sin simplificar para respetar
// exactamente el trazado de las calles.

/**
 * Obtiene la ruta sobre calles entre dos puntos usando OSRM.
 * overview=full entrega todos los puntos de la geometría real.
 * @param {[number,number]} start - [lat, lng]
 * @param {[number,number]} end   - [lat, lng]
 * @returns {Promise<[number,number][]|null>}
 */
export async function getRouteFromOSRM(start, end) {
  try {
    const url =
      `https://router.project-osrm.org/route/v1/car/` +
      `${start[1]},${start[0]};${end[1]},${end[0]}` +
      `?overview=full&geometries=geojson&steps=false`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.code !== 'Ok' || !data.routes?.length) {
      console.error('OSRM error:', data);
      return null;
    }

    // GeoJSON devuelve [lng, lat] → convertir a [lat, lng] para Leaflet
    const route = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
    console.log(`Ruta: ${route.length} pts, ${(data.routes[0].distance / 1000).toFixed(2)} km`);
    return route;
  } catch (error) {
    console.error('Error OSRM:', error);
    return null;
  }
}

/**
 * Interpola una ruta para que tenga al menos `targetPoints` puntos.
 * Solo añade puntos si la ruta viene con muy pocos (calles largas y rectas).
 * NO elimina puntos — la geometría original se respeta intacta.
 */
export function interpolateRoute(route, targetPoints = 60) {
  if (!route || route.length < 2) return route;
  if (route.length >= targetPoints) return route;

  const result = [];
  const segments = route.length - 1;
  const pointsPerSegment = Math.ceil(targetPoints / segments);

  for (let s = 0; s < segments; s++) {
    const a = route[s];
    const b = route[s + 1];
    const n = (s === segments - 1)
      ? targetPoints - result.length
      : pointsPerSegment;

    for (let p = 0; p < n; p++) {
      const t = p / n;
      result.push([
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
      ]);
    }
  }
  result.push(route[route.length - 1]);
  return result;
}

/**
 * Ruta en línea recta para drones.
 */
export function getStraightLineRoute(start, end, steps = 40) {
  const route = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    route.push([
      start[0] + (end[0] - start[0]) * t,
      start[1] + (end[1] - start[1]) * t,
    ]);
  }
  return route;
}

// ── Caché de rutas por incidente ──────────────────────────────────────────────
const INCIDENT_CACHE_TTL = 3600000; // 1 hora
const CACHE_VERSION = 7;
const ROUTE_INTERPOLATION_POINTS = 60;

export function getIncidentRoutesFromCache(incidentId) {
  try {
    const raw = localStorage.getItem(`c5_route_${incidentId}`);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (Date.now() - data.timestamp >= INCIDENT_CACHE_TTL) {
      localStorage.removeItem(`c5_route_${incidentId}`);
      return null;
    }
    if (data.version !== CACHE_VERSION) {
      localStorage.removeItem(`c5_route_${incidentId}`);
      return null;
    }
    return data.routes;
  } catch {
    return null;
  }
}

export function saveIncidentRoutesToCache(incidentId, routes) {
  try {
    localStorage.setItem(`c5_route_${incidentId}`, JSON.stringify({
      routes,
      version: CACHE_VERSION,
      timestamp: Date.now(),
    }));
  } catch (error) {
    console.error('Error guardando caché:', error);
  }
}

/**
 * Calcula rutas para Alarma Vecinal.
 * Patrulla: calles reales. Drone: línea recta.
 */
export async function calculateAlarmRoutes(incidentId, patrolBase, droneBase, targetCoords) {
  const cached = getIncidentRoutesFromCache(incidentId);
  if (cached) {
    console.log(`Caché: incidente ${incidentId}`);
    return cached;
  }

  try {
    const rawPatrulla = await getRouteFromOSRM(patrolBase, targetCoords);
    const routes = {
      patrulla: interpolateRoute(rawPatrulla, ROUTE_INTERPOLATION_POINTS),
      drone:    getStraightLineRoute(droneBase, targetCoords, 40),
    };
    saveIncidentRoutesToCache(incidentId, routes);
    return routes;
  } catch (error) {
    console.error('Error rutas alarma:', error);
    return null;
  }
}

/**
 * Calcula rutas para LPR / Vehículo Robado.
 * Vehículo e intercepta: calles reales.
 */
export async function calculateLPRRoutes(incidentId, vehicleStart, retenCoords, patrolBase) {
  const cached = getIncidentRoutesFromCache(incidentId);
  if (cached) {
    console.log(`Caché: incidente ${incidentId}`);
    return cached;
  }

  try {
    const [rawVehiculo, rawIntercepta] = await Promise.all([
      getRouteFromOSRM(vehicleStart, retenCoords),
      getRouteFromOSRM(patrolBase,   retenCoords),
    ]);
    const routes = {
      vehiculo:   interpolateRoute(rawVehiculo,   ROUTE_INTERPOLATION_POINTS),
      intercepta: interpolateRoute(rawIntercepta, ROUTE_INTERPOLATION_POINTS),
    };
    saveIncidentRoutesToCache(incidentId, routes);
    return routes;
  } catch (error) {
    console.error('Error rutas LPR:', error);
    return null;
  }
}

// ── Funciones legacy (no usadas por los escenarios actuales) ──────────────────
export function simplifyRoute(route, maxPoints = 30) {
  if (!route || route.length <= maxPoints) return route;
  const step = Math.floor(route.length / maxPoints);
  const simplified = [route[0]];
  for (let i = step; i < route.length - 1; i += step) simplified.push(route[i]);
  simplified.push(route[route.length - 1]);
  return simplified;
}

export function getRoutesFromCache() { return null; }
export function saveRoutesToCache() {}
export async function calculateAllRoutes() { return null; }
