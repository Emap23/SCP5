import { useState, useCallback, useRef, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import { initLeafletIcons } from "../utils/leafletInit";
import { MAP_CENTER, MAP_ZOOM } from "../constants/coordinates";
import { SCENARIOS } from "../config/scenarios";
import { APP_CONFIG } from "../config/app";
import { YOUTUBE_VIDEO_ID } from "../config/patrolRoutes";
import MarkerMovil from "./MarkerMovil";
import FlyTo from "./FlyTo";
import ZoomScaler from "./ZoomScaler";
import LogPanel from "./LogPanel";
import Header from "./Header";
import Legend from "./Legend";
import WelcomeScreen from "./WelcomeScreen";
import PatrolSystem from "./PatrolSystem";
import UnitModal from "./UnitModal";
import "../styles/mapAnimations.css";

initLeafletIcons();

/** Elige un elemento aleatorio del array */
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function C5Mapa() {
  const [scenario, setScenario]             = useState(null);
  const [msgs, setMsgs]                     = useState([]);
  const [markers, setMarkers]               = useState({});
  const [polys, setPolys]                   = useState([]);
  const [moviles, setMoviles]               = useState([]);
  const [flyTarget, setFlyTarget]           = useState(null);
  const [ciclo, setCiclo]                   = useState(0);
  const [loadingScenario, setLoadingScenario] = useState(false);

  // ── New state for clickable markers and alarm dispatch ──
  const [unitModalData, setUnitModalData]   = useState(null);
  const [activeAlarmId, setActiveAlarmId]    = useState(null);
  const [alarmCoords, setAlarmCoords]       = useState(null);

  const timers     = useRef([]);
  const cicRef     = useRef(0);
  const loadingRef = useRef(false);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const ts = () => {
    const n = new Date();
    return `${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`;
  };

  const log   = useCallback((x, c = "#a5f3fc") => setMsgs(p => [...p, { x, c, t: ts() }]), []);
  const fly   = useCallback((lat, lng, z = 16)  => setFlyTarget([lat, lng, z]), []);
  const after = useCallback((ms, fn) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  }, []);

  const mSet  = useCallback((id, pos, icon, popup = "") =>
    setMarkers(m => ({ ...m, [id]: { pos, icon, popup } })), []);
  const mDel  = useCallback(id => setMarkers(m => { const n = { ...m }; delete n[id]; return n; }), []);

  const pSet  = useCallback((id, pts, color, dash = false, w = 5) =>
    setPolys(p => [...p.filter(x => x.id !== id), { id, pts, color, dash, w }]), []);
  const pDel  = useCallback(id => setPolys(p => p.filter(x => x.id !== id)), []);

  const mvAdd = useCallback((id, ruta, icon, vel, done, iconFinal = null, milestones = [], onProgress = null, rotateIcon = null) =>
    setMoviles(p => [...p.filter(x => x.id !== id), { id, ruta, icon, vel, done, iconFinal, milestones, onProgress, rotateIcon }]), []);
  const mvDel = useCallback(id => setMoviles(p => p.filter(x => x.id !== id)), []);

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setMarkers({});
    setPolys([]);
    setMoviles([]);
    setMsgs([]);
    setActiveAlarmId(null);
    setAlarmCoords(null);
  }, []);

  // ── Marker click handler (for scenario markers) ──────────────────────────
  const handleMarkerClick = useCallback((markerData) => {
    setUnitModalData(markerData);
  }, []);

  // ── Drone dispatched callback ─────────────────────────────────────────────
  const handleDroneDispatched = useCallback((droneId, alarm) => {
    log(`🚨 DRONE ${droneId} DESPACHADO — rumbo a alarma en ${alarm.direccion}`, "#f43f5e");
    fly(alarm.coords[0], alarm.coords[1], 17);
    after(6000, () => {
      log(`✅ ${droneId} en posición sobre alarma ${alarm.id} — vigilancia activa`, "#10b981");
    });
  }, [log, fly, after]);

  // ── Runner genérico de escenarios ──────────────────────────────────────────
  const runScenario = useCallback(async (scenarioDef) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoadingScenario(true);
    clearAll();

    const incident = pickRandom(scenarioDef.incidentPool);
    setScenario(scenarioDef.id);
    setMsgs([{ x: `Incidente ${incident.id} seleccionado — calculando rutas...`, c: "#f59e0b", t: ts() }]);

    const routes = await scenarioDef.calculateRoutes(incident);
    loadingRef.current = false;
    setLoadingScenario(false);

    if (routes) {
      scenarioDef.run(
        { log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel },
        routes,
        incident
      );

      // If this is an alarm scenario, dispatch nearest drone after a delay
      if (scenarioDef.id === "alarma") {
        const citizenCoords = incident.ciudadano.coords;
        after(4000, () => {
          const alarmId = `AV-DISPATCH-${incident.id}`;
          setAlarmCoords(citizenCoords);
          setActiveAlarmId(alarmId);
        });
      }
    } else {
      log("Error calculando rutas — verifique la conexión de red", "#ef4444");
      setScenario(null);
    }
  }, [clearAll, log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel]);

  // ── Ciclo automático de escenarios ─────────────────────────────────────────
  const handleNueva = useCallback(() => {
    const n = cicRef.current + 1;
    cicRef.current = n;
    setCiclo(n);
    runScenario(SCENARIOS[(n - 1) % SCENARIOS.length]);
  }, [runScenario]);

  // ── Build click handler for scenario markers ───────────────────────────────
  const buildMarkerClickData = useCallback((id, m) => {
    // Determine type and data from marker id
    if (id === "delegacion") {
      return {
        type: "delegacion",
        label: "C5 Centro de Mando",
        status: "OPERATIVO",
        statusColor: "#dc2626",
        rows: [
          { label: "Sistema", value: "SCP PUEBLA" },
          { label: "Estado", value: "Activo — 24/7" },
          { label: "Operadores", value: "12 en turno" },
          { label: "Cámaras", value: "346 conectadas" },
        ],
      };
    }
    if (id.startsWith("ciudadano")) {
      return {
        type: "ciudadano",
        label: "Reporte Ciudadano",
        status: id.includes("ok") ? "ATENDIDO" : "EMERGENCIA",
        statusColor: id.includes("ok") ? "#10b981" : "#dc2626",
        rows: [
          { label: "Tipo", value: "Alarma Vecinal" },
          { label: "Estado", value: id.includes("ok") ? "Atendido" : "En espera" },
        ],
      };
    }
    if (id.startsWith("p1-fin") || id.startsWith("p2-fin")) {
      return {
        type: "patrulla",
        label: m.popup || "Patrulla",
        status: "EN POSICIÓN",
        statusColor: "#3b82f6",
        video: YOUTUBE_VIDEO_ID,
        rows: [
          { label: "Tipo", value: "Patrulla SCP" },
          { label: "Estado", value: "En sitio" },
          { label: "Dashcam", value: "HD 1080p" },
        ],
      };
    }
    if (id.startsWith("drone")) {
      return {
        type: "drone",
        label: m.popup || "Drone",
        status: "EN POSICIÓN",
        statusColor: "#a78bfa",
        video: YOUTUBE_VIDEO_ID,
        rows: [
          { label: "Tipo", value: "Drone C5" },
          { label: "Cámara", value: "Térmica + 4K" },
          { label: "Estado", value: "Transmitiendo" },
        ],
      };
    }
    if (id.startsWith("lpr")) {
      return {
        type: "lpr",
        label: m.popup || "LPR",
        status: "ACTIVO",
        statusColor: "#22d3ee",
        video: YOUTUBE_VIDEO_ID,
        rows: [
          { label: "Tipo", value: id.includes("2") ? "LPR Móvil" : "LPR Fijo" },
          { label: "Estado", value: "Monitoreando" },
        ],
      };
    }
    if (id.startsWith("reten")) {
      return {
        type: "reten",
        label: "Retén Vehicular",
        status: "ACTIVO",
        statusColor: "#ef4444",
        rows: [
          { label: "Tipo", value: "Retén de Control" },
          { label: "Estado", value: "Bloqueando vía" },
        ],
      };
    }
    if (id.startsWith("vehiculo")) {
      return {
        type: "vehiculo",
        label: m.popup || "Vehículo",
        status: "EN ALERTA",
        statusColor: "#f97316",
        rows: [
          { label: "Tipo", value: "Vehículo Robado" },
          { label: "Estado", value: "Rastreando" },
        ],
      };
    }
    return {
      type: "generic",
      label: m.popup || id,
      status: "ACTIVO",
      rows: [],
    };
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Mapa base */}
      <div style={{ position: "absolute", inset: 0 }}>
        <MapContainer
          center={MAP_CENTER}
          zoom={MAP_ZOOM}
          style={{ width: "100%", height: "100%" }}
          zoomControl={true}
        >
          <TileLayer
            url={APP_CONFIG.map.tileUrl}
            attribution={APP_CONFIG.map.tileAttribution}
            maxZoom={APP_CONFIG.map.maxZoom}
          />
          <FlyTo target={flyTarget} />
          <ZoomScaler />

          {/* Patrol System — manages drones, LPR movil, alarmas, oficiales, coverage circles */}
          <PatrolSystem
            onMarkerClick={handleMarkerClick}
            activeAlarmId={activeAlarmId}
            alarmCoords={alarmCoords}
            onDroneDispatched={handleDroneDispatched}
          />

          {polys.map(p => (
            <Polyline
              key={p.id}
              positions={p.pts}
              pathOptions={{
                color: p.color,
                weight: p.w || 5,
                dashArray: p.dash ? "12 8" : undefined,
                opacity: 0.95,
                lineCap: "round",
                lineJoin: "round",
              }}
            />
          ))}

          {Object.entries(markers).map(([id, m]) => (
            <Marker
              key={id}
              position={m.pos}
              icon={m.icon}
              eventHandlers={{
                click: () => {
                  const data = buildMarkerClickData(id, m);
                  setUnitModalData(data);
                },
              }}
            >
              {/* No default popup — we use UnitModal instead */}
            </Marker>
          ))}

          {moviles.map(m => (
            <MarkerMovil
              key={m.id}
              ruta={m.ruta}
              icon={m.icon}
              iconFinal={m.iconFinal}
              vel={m.vel}
              onComplete={m.done}
              milestones={m.milestones}
              onProgress={m.onProgress}
              rotateIcon={m.rotateIcon}
            />
          ))}
        </MapContainer>
      </div>

      {/* Header */}
      <Header
        scenario={scenario}
        scenarios={SCENARIOS}
        onScenarioClick={runScenario}
        onNuevaMisionClick={handleNueva}
        ciclo={ciclo}
        disabled={loadingScenario}
      />

      {/* Leyenda */}
      <Legend />

      {/* Pantalla de bienvenida */}
      {!scenario && <WelcomeScreen />}

      {/* Indicador de carga de rutas */}
      {loadingScenario && (
        <div className="loading-routes-overlay">
          <div className="loading-routes-spinner" />
          <span>{APP_CONFIG.loadingRoutesText}</span>
        </div>
      )}

      {/* Panel de logs */}
      <LogPanel msgs={msgs} />

      {/* Unit info modal — appears when clicking any map element */}
      <UnitModal
        data={unitModalData}
        onClose={() => setUnitModalData(null)}
      />
    </>
  );
}
