import { useEffect, useRef, useCallback } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { getStraightLineRoute, getRouteFromOSRM, interpolateRoute } from "../utils/routingService";
import { createDroneIcon, createLPRIcon, createPatrullaIcon } from "../utils/mapIcons";
import {
  DRONE_PATROL_ROUTES,
  LPR_MOVIL_PATROLS,
  LPR_FIJOS,
  OFICIALES_EN_SERVICIO,
  PATRULLAS_EN_SERVICIO,
  YOUTUBE_VIDEO_ID,
} from "../config/patrolRoutes";
import { UNIDADES } from "../config/operativos";

import imgOficial from "../assets/iconos/OFICIAL.png";
import imgPatrulla from "../assets/iconos/PATRULLA.png";

/**
 * Creates an "oficial" icon for the static officers on map.
 */
function createOficialIcon(nombre) {
  const imgSize = 60;
  const containerW = 160;
  const totalH = imgSize + 24;
  return L.divIcon({
    html: `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.7))">
       <img src="${imgOficial}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:contain;" />
       <div style="display:inline-block;background:#3b82f6;color:#fff;font-size:9px;font-weight:800;
         padding:2px 8px;border-radius:3px;margin-top:3px;font-family:monospace;
         letter-spacing:1px;white-space:nowrap;box-shadow:0 0 10px #3b82f699;">${nombre}</div>
     </div>`,
    className: "",
    iconSize: [containerW, totalH],
    iconAnchor: [containerW / 2, totalH],
  });
}

function createPatrullaEstacionadaIcon(nombre) {
  const imgSize = 60;
  const containerW = 160;
  const totalH = imgSize + 24;
  return L.divIcon({
    html: `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.7))">
       <img src="${imgPatrulla}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:contain;" />
       <div style="display:inline-block;background:#1d4ed8;color:#fff;font-size:9px;font-weight:800;
         padding:2px 8px;border-radius:3px;margin-top:3px;font-family:monospace;
         letter-spacing:1px;white-space:nowrap;box-shadow:0 0 10px #1d4ed899;">${nombre}</div>
     </div>`,
    className: "",
    iconSize: [containerW, totalH],
    iconAnchor: [containerW / 2, totalH],
  });
}

/**
 * Haversine distance in meters between two [lat, lng] points.
 */
function haversineDistance(a, b) {
  const R = 6371000;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/**
 * PatrolSystem — manages all persistent map elements:
 *  - Drone patrol loops
 *  - LPR Movil patrol loop
 *  - LPR Fijo static markers
 *  - Oficiales / Patrullas static markers with range circles
 *  - Clickable markers → onMarkerClick callback
 *  - Nearest drone dispatch to alarm (triggered by scenario)
 */
export default function PatrolSystem({ onMarkerClick, activeAlarmId, alarmCoords, onDroneDispatched }) {
  const map = useMap();

  // Refs for all managed layers
  const droneMarkersRef = useRef({});   // { droneId: L.marker }
  const droneRafsRef = useRef({});      // { droneId: rafId }
  const droneCirclesRef = useRef({});   // { droneId: L.circle }
  const dronePolylinesRef = useRef({}); // { droneId: L.polyline }
  const dronePositionsRef = useRef({}); // { droneId: [lat, lng] } — current position
  const droneDispatchedRef = useRef({}); // { droneId: true } — whether dispatched to alarm

  const lprMovilLayersRef = useRef([]);  // { marker, raf, circle, polyline, posRef } per LPR Movil

  const staticLayersRef = useRef([]);   // all static L.marker + L.circle

  const dispatchLinesRef = useRef({});  // { droneId: L.polyline } — dispatch route

  const cleanedUpRef = useRef(false);

  // ── Build all drone patrol routes (interpolated) ───────────────────────────
  const buildDroneRoute = useCallback((waypoints) => {
    // Build a straight-line interpolated route through all waypoints
    let fullRoute = [];
    for (let i = 0; i < waypoints.length - 1; i++) {
      const segment = getStraightLineRoute(waypoints[i], waypoints[i + 1], 30);
      // avoid duplicating the joining point
      if (i > 0) segment.shift();
      fullRoute = fullRoute.concat(segment);
    }
    return fullRoute;
  }, []);

  // ── Animate a marker along a route in loop ────────────────────────────────
  const animateLoop = useCallback((marker, route, speed, circleLayer, posRef, idKey) => {
    const total = route.length;
    const segDuration = speed;
    const totalDuration = segDuration * (total - 1);
    let startTime = null;

    function frame(now) {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) % totalDuration; // loop
      const t = elapsed / totalDuration;
      const floatIdx = t * (total - 1);
      const segIdx = Math.floor(floatIdx);
      const segT = floatIdx - segIdx;

      if (segIdx < total - 1) {
        const a = route[segIdx];
        const b = route[segIdx + 1];
        const pos = [
          a[0] + (b[0] - a[0]) * segT,
          a[1] + (b[1] - a[1]) * segT,
        ];
        marker.setLatLng(pos);
        if (circleLayer) circleLayer.setLatLng(pos);
        if (posRef) posRef.current = pos;
        if (idKey) dronePositionsRef.current[idKey] = pos;
      }

      return requestAnimationFrame(frame);
    }

    return requestAnimationFrame(frame);
  }, []);

  // ── Dispatch nearest drone to alarm ────────────────────────────────────────
  const dispatchDroneToAlarm = useCallback((alarmCoords, alarmId) => {
    // Find nearest drone
    let nearestId = null;
    let nearestDist = Infinity;

    for (const [droneId, pos] of Object.entries(dronePositionsRef.current)) {
      if (droneDispatchedRef.current[droneId]) continue; // already dispatched
      const dist = haversineDistance(pos, alarmCoords);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestId = droneId;
      }
    }

    if (!nearestId) return null;

    // Cancel the patrol loop for this drone
    if (droneRafsRef.current[nearestId]) {
      cancelAnimationFrame(droneRafsRef.current[nearestId]);
      droneRafsRef.current[nearestId] = null;
    }

    droneDispatchedRef.current[nearestId] = true;

    // Get current position
    const startPos = dronePositionsRef.current[nearestId] || [19.04610, -98.20280];
    const dispatchRoute = getStraightLineRoute(startPos, alarmCoords, 50);

    // Draw dispatch route
    const dispatchLine = L.polyline(dispatchRoute, {
      color: "#ef4444",
      weight: 3,
      dashArray: "8 6",
      opacity: 0.9,
    }).addTo(map);
    dispatchLinesRef.current[nearestId] = dispatchLine;

    // Animate to alarm
    const marker = droneMarkersRef.current[nearestId];
    const circle = droneCirclesRef.current[nearestId];
    if (!marker) return nearestId;

    const totalDuration = 80 * (dispatchRoute.length - 1); // fast dispatch
    let startTime = null;

    function frame(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(elapsed / totalDuration, 1);
      const floatIdx = t * (dispatchRoute.length - 1);
      const segIdx = Math.floor(floatIdx);
      const segT = floatIdx - segIdx;

      if (segIdx < dispatchRoute.length - 1) {
        const a = dispatchRoute[segIdx];
        const b = dispatchRoute[segIdx + 1];
        const pos = [
          a[0] + (b[0] - a[0]) * segT,
          a[1] + (b[1] - a[1]) * segT,
        ];
        marker.setLatLng(pos);
        if (circle) circle.setLatLng(pos);
        dronePositionsRef.current[nearestId] = pos;
      }

      if (t < 1) {
        droneRafsRef.current[nearestId] = requestAnimationFrame(frame);
      } else {
        // Arrived at alarm — hover in place
        marker.setLatLng(alarmCoords);
        if (circle) circle.setLatLng(alarmCoords);
        dronePositionsRef.current[nearestId] = alarmCoords;

        // Remove dispatch line after arrival
        setTimeout(() => {
          if (dispatchLinesRef.current[nearestId]) {
            map.removeLayer(dispatchLinesRef.current[nearestId]);
            delete dispatchLinesRef.current[nearestId];
          }
        }, 3000);
      }
    }

    droneRafsRef.current[nearestId] = requestAnimationFrame(frame);

    return nearestId;
  }, [map]);

  // ── Initialize everything ─────────────────────────────────────────────────
  useEffect(() => {
    if (!map) return;
    cleanedUpRef.current = false;

    // ── 1. Drone patrols ──────────────────────────────────────────────────────
    for (const [droneId, config] of Object.entries(DRONE_PATROL_ROUTES)) {
      const unit = UNIDADES.find(u => u.id === droneId);
      const nombre = unit?.nombre || droneId;

      // Patrol polyline
      const polyline = L.polyline(config.waypoints, {
        color: config.color,
        weight: 2,
        dashArray: "6 4",
        opacity: 0.5,
      }).addTo(map);
      dronePolylinesRef.current[droneId] = polyline;

      // Range circle
      const circle = L.circle(config.waypoints[0], {
        radius: config.rangeRadius,
        color: config.color,
        fillColor: config.rangeColor.replace(/[\d.]+\)$/, "0.15)"),
        fillOpacity: 0.15,
        weight: 1,
        dashArray: "4 4",
        opacity: 0.6,
      }).addTo(map);
      droneCirclesRef.current[droneId] = circle;

      // Drone marker
      const marker = L.marker(config.waypoints[0], {
        icon: createDroneIcon(nombre),
        zIndexOffset: 1000,
      }).addTo(map);

      marker.on("click", () => {
        const pos = dronePositionsRef.current[droneId] || config.waypoints[0];
        onMarkerClick?.({
          type: "drone",
          label: nombre,
          status: droneDispatchedRef.current[droneId] ? "DESPACHADO A ALARMA" : "PATRULLANDO",
          statusColor: droneDispatchedRef.current[droneId] ? "#ef4444" : "#10b981",
          video: YOUTUBE_VIDEO_ID,
          rows: [
            { label: "ID", value: droneId },
            { label: "Tipo", value: "Drone de Vigilancia" },
            { label: "Altitud", value: "120m AGL" },
            { label: "Velocidad", value: "45 km/h" },
            { label: "Cámara", value: "Térmica + Óptica 4K" },
            { label: "Posición", value: `${pos[0].toFixed(5)}, ${pos[1].toFixed(5)}` },
            { label: "Autonomía", value: "38 min restantes" },
          ],
        });
      });

      droneMarkersRef.current[droneId] = marker;
      dronePositionsRef.current[droneId] = config.waypoints[0];

      // Animate patrol loop
      const route = buildDroneRoute(config.waypoints);
      const rafId = animateLoop(marker, route, config.speed, circle, null, droneId);
      droneRafsRef.current[droneId] = rafId;
    }

    // ── 2. LPR Fijo markers ─────────────────────────────────────────────────
    for (const lpr of LPR_FIJOS) {
      const circle = L.circle(lpr.coords, {
        radius: lpr.rangeRadius,
        color: "#0891b2",
        fillColor: lpr.rangeColor.replace(/[\d.]+\)$/, "0.12)"),
        fillOpacity: 0.12,
        weight: 1,
        dashArray: "4 4",
        opacity: 0.6,
      }).addTo(map);
      staticLayersRef.current.push(circle);

      const marker = L.marker(lpr.coords, {
        icon: createLPRIcon(false),
        zIndexOffset: 500,
      }).addTo(map);
      marker.on("click", () => {
        onMarkerClick?.({
          type: "lpr",
          label: lpr.nombre,
          status: "ACTIVO — MONITOREANDO",
          statusColor: "#22d3ee",
          video: YOUTUBE_VIDEO_ID,
          rows: [
            { label: "ID", value: lpr.id },
            { label: "Tipo", value: "LPR Fijo" },
            { label: "Vialidad", value: lpr.vialidad },
            { label: "Rango", value: `${lpr.rangeRadius}m` },
            { label: "Placas/hr", value: "~1,200" },
            { label: "Estado", value: "Operativo" },
          ],
        });
      });
      staticLayersRef.current.push(marker);
    }

    // ── 3. LPR Móvil patrols ──────────────────────────────────────────────────
    for (const lprMovil of LPR_MOVIL_PATROLS) {
      (async () => {
        if (cleanedUpRef.current) return;
        // Build street route through all waypoints
        let fullRoute = [];
        for (let i = 0; i < lprMovil.waypoints.length - 1; i++) {
          const seg = await getRouteFromOSRM(
            lprMovil.waypoints[i],
            lprMovil.waypoints[i + 1]
          );
          if (seg) {
            const interp = interpolateRoute(seg, 40);
            if (i > 0) interp.shift();
            fullRoute = fullRoute.concat(interp);
          }
        }
        if (fullRoute.length < 2 || cleanedUpRef.current) return;

        // Patrol polyline
        const polyline = L.polyline(fullRoute, {
          color: lprMovil.color,
          weight: 2,
          dashArray: "6 4",
          opacity: 0.4,
        }).addTo(map);

        // Range circle
        const circle = L.circle(fullRoute[0], {
          radius: lprMovil.rangeRadius,
          color: lprMovil.color,
          fillColor: lprMovil.rangeColor.replace(/[\d.]+\)$/, "0.12)"),
          fillOpacity: 0.12,
          weight: 1,
          dashArray: "4 4",
          opacity: 0.6,
        }).addTo(map);

        // Position ref for this specific LPR Movil
        const posRef = { current: fullRoute[0] };

        // Marker
        const marker = L.marker(fullRoute[0], {
          icon: createLPRIcon(true),
          zIndexOffset: 800,
        }).addTo(map);
        marker.on("click", () => {
          const pos = posRef.current || fullRoute[0];
          onMarkerClick?.({
            type: "lpr",
            label: lprMovil.nombre,
            status: "EN MOVIMIENTO — PATRULLANDO",
            statusColor: "#0ea5e9",
            video: YOUTUBE_VIDEO_ID,
            rows: [
              { label: "ID", value: lprMovil.id },
              { label: "Tipo", value: "LPR Móvil" },
              { label: "Rango", value: `${lprMovil.rangeRadius}m` },
              { label: "Velocidad", value: "30 km/h" },
              { label: "Placas/hr", value: "~800" },
              { label: "Posición", value: `${pos[0].toFixed(5)}, ${pos[1].toFixed(5)}` },
            ],
          });
        });

        // Animate loop
        const rafId = animateLoop(marker, fullRoute, lprMovil.speed, circle, posRef, null);

        lprMovilLayersRef.current.push({ marker, raf: rafId, circle, polyline, posRef });
      })();
    }

    // ── 4. Oficiales ────────────────────────────────────────────────────────
    for (const of_ of OFICIALES_EN_SERVICIO) {
      const circle = L.circle(of_.coords, {
        radius: of_.rangeRadius,
        color: "#3b82f6",
        fillColor: of_.rangeColor.replace(/[\d.]+\)$/, "0.10)"),
        fillOpacity: 0.10,
        weight: 1,
        dashArray: "4 4",
        opacity: 0.5,
      }).addTo(map);
      staticLayersRef.current.push(circle);

      const marker = L.marker(of_.coords, {
        icon: createOficialIcon(of_.nombre),
        zIndexOffset: 500,
      }).addTo(map);
      marker.on("click", () => {
        onMarkerClick?.({
          type: "patrulla",
          label: of_.nombre,
          status: "EN SERVICIO",
          statusColor: "#3b82f6",
          video: YOUTUBE_VIDEO_ID,
          rows: [
            { label: "ID", value: of_.id },
            { label: "Tipo", value: "Oficial de Policía" },
            { label: "Sector", value: of_.sector },
            { label: "Rango", value: `${of_.rangeRadius}m` },
            { label: "Equipo", value: "Cámara corporal HD" },
            { label: "Estado", value: "Activo" },
          ],
        });
      });
      staticLayersRef.current.push(marker);
    }

    // ── 5. Patrullas estáticas ──────────────────────────────────────────────
    for (const pat of PATRULLAS_EN_SERVICIO) {
      const circle = L.circle(pat.coords, {
        radius: pat.rangeRadius,
        color: "#dc2626",
        fillColor: pat.rangeColor.replace(/[\d.]+\)$/, "0.08)"),
        fillOpacity: 0.08,
        weight: 1,
        dashArray: "4 4",
        opacity: 0.4,
      }).addTo(map);
      staticLayersRef.current.push(circle);

      const marker = L.marker(pat.coords, {
        icon: createPatrullaEstacionadaIcon(pat.nombre),
        zIndexOffset: 500,
      }).addTo(map);
      marker.on("click", () => {
        onMarkerClick?.({
          type: "patrulla",
          label: pat.nombre,
          status: "ESTACIONADA — EN SERVICIO",
          statusColor: "#dc2626",
          video: YOUTUBE_VIDEO_ID,
          rows: [
            { label: "ID", value: pat.id },
            { label: "Tipo", value: "Patrulla SCP" },
            { label: "Sector", value: pat.sector },
            { label: "Rango", value: `${pat.rangeRadius}m` },
            { label: "Dashcam", value: "HD 1080p" },
            { label: "Estado", value: "Operativa" },
          ],
        });
      });
      staticLayersRef.current.push(marker);
    }

    // ── Cleanup ─────────────────────────────────────────────────────────────
    return () => {
      cleanedUpRef.current = true;

      // Cancel drone RAFs and remove layers
      for (const [id, rafId] of Object.entries(droneRafsRef.current)) {
        if (rafId) cancelAnimationFrame(rafId);
      }
      for (const m of Object.values(droneMarkersRef.current)) map.removeLayer(m);
      for (const c of Object.values(droneCirclesRef.current)) map.removeLayer(c);
      for (const p of Object.values(dronePolylinesRef.current)) map.removeLayer(p);
      for (const p of Object.values(dispatchLinesRef.current)) map.removeLayer(p);

      droneMarkersRef.current = {};
      droneRafsRef.current = {};
      droneCirclesRef.current = {};
      dronePolylinesRef.current = {};
      dronePositionsRef.current = {};
      droneDispatchedRef.current = {};
      dispatchLinesRef.current = {};

      // LPR Movil(es)
      for (const entry of lprMovilLayersRef.current) {
        if (entry.raf) cancelAnimationFrame(entry.raf);
        if (entry.marker) map.removeLayer(entry.marker);
        if (entry.circle) map.removeLayer(entry.circle);
        if (entry.polyline) map.removeLayer(entry.polyline);
      }
      lprMovilLayersRef.current = [];

      // Static layers
      for (const layer of staticLayersRef.current) map.removeLayer(layer);
      staticLayersRef.current = [];
    };
  }, [map, buildDroneRoute, animateLoop, onMarkerClick]);

  // ── Respond to active alarm by dispatching nearest drone ──────────────────
  useEffect(() => {
    if (!activeAlarmId || !alarmCoords || !map) return;

    const alarm = {
      id: activeAlarmId,
      coords: alarmCoords,
      direccion: "Posición dinámica",
    };

    const dispatchedDroneId = dispatchDroneToAlarm(alarm.coords, alarm.id);
    if (dispatchedDroneId) {
      onDroneDispatched?.(dispatchedDroneId, alarm);
    }
  }, [activeAlarmId, alarmCoords, map, dispatchDroneToAlarm, onDroneDispatched]);

  return null;
}
