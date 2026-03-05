/**
 * Definición declarativa de escenarios operativos del SCP.
 *
 * Para agregar un nuevo escenario, añade un objeto al array SCENARIOS con:
 *   id               — identificador único (string)
 *   label            — nombre que aparece en el botón del header
 *   icon             — imagen importada para el botón del header
 *   incidentPool     — array de incidentes definidos en operativos.js
 *   calculateRoutes(incident) — calcula las rutas OSRM para el incidente elegido
 *   run(helpers, routes, incident) — orquesta los eventos del escenario
 *
 * La función `run` recibe:
 *   helpers  = { log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel }
 *   routes   = rutas calculadas por calculateRoutes()
 *   incident = incidente elegido aleatoriamente del incidentPool
 */

import imgAlarmaVecinal from "../assets/iconos/AlarmaVecinal.png";
import imgLPRFijo from "../assets/iconos/LPR_Fijo.png";

import {
  UNIDADES,
  DELEGACION,
  INCIDENTES_ALARMA,
  INCIDENTES_LPR,
} from "./operativos";
import { ANIMATION_SPEEDS, EVENT_DELAYS, ROUTE_COLORS } from "../constants/animations";
import {
  createPatrullaIcon,
  createPatrullaRotadoIcon,
  createCiudadanoIcon,
  createDroneIcon,
  createVehiculoIcon,
  createVehiculoRotadoIcon,
  createLPRIcon,
  createDelegacionIcon,
  createRetenIcon,
  createResultadoLPRIcon,
  offsetLatLng,
} from "../utils/mapIcons";
import { calculateAlarmRoutes, calculateLPRRoutes } from "../utils/routingService";
import { fill } from "../utils/templateUtils";
import { APP_CONFIG } from "./app";

/** Busca una unidad por ID en UNIDADES */
function getUnit(id) {
  return UNIDADES.find(u => u.id === id) ?? { nombre: id, base: [0, 0] };
}

/** Convierte los milestones de un incidente en el formato que acepta MarkerMovil */
function buildMilestones(milestones, tplData) {
  return milestones.map(m => ({ pct: m.pct, label: fill(m.msg, tplData) }));
}

export const SCENARIOS = [
  // ── Escenario 1: Alarma Vecinal ────────────────────────────────────────────
  {
    id: "alarma",
    label: "ALARMA VECINAL",
    icon: imgAlarmaVecinal,

    incidentPool: INCIDENTES_ALARMA,

    async calculateRoutes(incident) {
      const patrol = getUnit(incident.unidadPatrullaId);
      const drone  = getUnit(incident.unidadDroneId);
      return calculateAlarmRoutes(
        incident.id,
        patrol.base,
        drone.base,
        incident.ciudadano.coords
      );
    },

    run({ log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel }, routes, incident) {
      const patrol = getUnit(incident.unidadPatrullaId);
      const drone  = getUnit(incident.unidadDroneId);
      const tpl    = {
        unidad:      patrol.nombre,
        unidadDrone: drone.nombre,
        direccion:   incident.ciudadano.direccion,
      };

      fly(incident.ciudadano.coords[0], incident.ciudadano.coords[1], 15);
      log("▶ ALARMA VECINAL ACTIVADA — C5 Puebla recibe señal de emergencia", "#dc2626");
      log(`Centro de Mando SCP-05 en línea — asignando recursos al cuadrante (${incident.id})`, "#a5f3fc");

      mSet("delegacion", DELEGACION, createDelegacionIcon(), "C5 Centro de Mando");

      // 1. Ciudadano en alerta
      after(EVENT_DELAYS.CIUDADANO_ALERTA ?? EVENT_DELAYS.ALARMA_RECIBIDA, () => {
        mSet("ciudadano", incident.ciudadano.coords, createCiudadanoIcon("alert"), "Ciudadano solicitando ayuda");
        log(`Ciudadano reportado en ${incident.ciudadano.direccion} — solicita auxilio urgente`, "#fbbf24");
        log("Coordenadas recibidas — evaluando unidades disponibles más cercanas", "#a5f3fc");
      });

      // 2. Patrulla
      after(EVENT_DELAYS.PATRULLA_DESPACHADA, () => {
        pSet("r-p1", routes.patrulla, ROUTE_COLORS.PATRULLA, false, 5);
        fly(patrol.base[0], patrol.base[1], 16);
        log(`${patrol.nombre} despachada — en ruta hacia ${incident.ciudadano.direccion}`, "#60a5fa");

        after(EVENT_DELAYS.PATRULLA_START, () => {
          mvAdd(
            "patrol1",
            routes.patrulla,
            createPatrullaRotadoIcon(0, patrol.nombre),
            ANIMATION_SPEEDS.PATRULLA,
            () => {
              mvDel("patrol1");
              pDel("r-p1");
              mDel("ciudadano");
              const posIzq = offsetLatLng(incident.ciudadano.coords, "left",  0.00030);
              const posDer = offsetLatLng(incident.ciudadano.coords, "right", 0.00030);
              mSet("ciudadano-ok", posIzq, createCiudadanoIcon("attended"), "Ciudadano atendido");
              mSet("p1-fin",       posDer, createPatrullaIcon(false, patrol.nombre), `${patrol.nombre} llegó`);
              fly(incident.ciudadano.coords[0], incident.ciudadano.coords[1], 17);
              log(`✅ CIUDADANO ATENDIDO — ${patrol.nombre} en sitio, ${incident.ciudadano.direccion}`, "#10b981");
              log(`Caso registrado en ${APP_CONFIG.systemName} — folio ${incident.id}-${String(Date.now()).slice(-4)}`, "#4b5563");
            },
            null,
            buildMilestones(incident.milestones, tpl),
            log,
            (angleDeg) => createPatrullaRotadoIcon(angleDeg, patrol.nombre)
          );
        });
      });

      // 3. Drone
      after(EVENT_DELAYS.DRONE_DESPACHADO, () => {
        mSet("drone-base", drone.base, createDroneIcon(drone.nombre), "Drone despegando");
        pSet("r-drone", routes.drone, ROUTE_COLORS.DRONE, true, 3);
        log(`${drone.nombre} despegando desde base C5 — vuelo directo al objetivo`, "#10b981");

        after(EVENT_DELAYS.DRONE_START, () => {
          mDel("drone-base");
          mvAdd(
            "drone1",
            routes.drone,
            createDroneIcon(drone.nombre),
            ANIMATION_SPEEDS.DRONE,
            () => {
              mvDel("drone1");
              pDel("r-drone");
              const posDrone = [incident.ciudadano.coords[0] + 0.00025, incident.ciudadano.coords[1]];
              mSet("drone-fin", posDrone, createDroneIcon(drone.nombre), "Drone en posición");
              log(`✅ ${drone.nombre} en posición sobre ${incident.ciudadano.direccion} — transmisión activa al C5`, "#34d399");
            },
            null,
            buildMilestones(incident.milestonesDrone, tpl),
            log
          );
        });
      });

      after(EVENT_DELAYS.CICLO_COMPLETADO, () =>
        log(APP_CONFIG.missionCompletedText, "#4b5563")
      );
    },
  },

  // ── Escenario 2: LPR / Vehículo Robado ────────────────────────────────────
  {
    id: "lpr",
    label: "LPR / VEHÍCULO ROBADO",
    icon: imgLPRFijo,

    incidentPool: INCIDENTES_LPR,

    async calculateRoutes(incident) {
      const patrol = getUnit(incident.unidadPatrullaId);
      return calculateLPRRoutes(
        incident.id,
        incident.inicio,
        incident.reten,
        patrol.base
      );
    },

    run({ log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel }, routes, incident) {
      const patrol = getUnit(incident.unidadPatrullaId);
      const v = incident.vehiculo;
      const tpl = {
        placa:        v.placa,
        tipo:         v.tipo,
        modelo:       v.modelo,
        color:        v.color,
        unidad:       patrol.nombre,
        vialidadFijo: incident.lprFijo.vialidad,
        vialidadMovil: incident.lprMovil.vialidad,
      };

      fly(incident.lprFijo.coords[0], incident.lprFijo.coords[1], 15);
      log("▶ SISTEMA LPR ACTIVADO — Alerta de vehículo con reporte de robo", "#dc2626");
      log(`Red de cámaras LPR en línea — escaneando placas en tiempo real (${incident.id})`, "#a5f3fc");

      mSet("delegacion", DELEGACION, createDelegacionIcon(), "C5 Centro de Mando");

      // 1. LPR activa
      after(EVENT_DELAYS.LPR_ALERTA, () => {
        mSet("lpr1", incident.lprFijo.coords,  createLPRIcon(false), "LPR Fijo");
        mSet("lpr2", incident.lprMovil.coords, createLPRIcon(true),  "LPR Móvil");
        log(`LPR Fijo activo en ${incident.lprFijo.vialidad} — monitoreando flujo vehicular`, "#60a5fa");
        log(`LPR Móvil activo en ${incident.lprMovil.vialidad} — cobertura ampliada`, "#60a5fa");
      });

      // 2. Vehículo robado
      after(EVENT_DELAYS.VEHICULO_MOVIMIENTO, () => {
        mSet("vehiculo", incident.inicio, createVehiculoIcon(true), `${v.tipo} ${v.placa}`);
        fly(incident.inicio[0], incident.inicio[1], 16);
        log(`⚠ LPR detecta placas ${v.placa} (${v.tipo} ${v.color}) — cotejando base REPUVE`, "#fbbf24");
        pSet("r-vehiculo", routes.vehiculo, ROUTE_COLORS.VEHICULO, false, 4);

        after(2000, () => {
          mDel("vehiculo");
          mvAdd(
            "vehiculo-mov",
            routes.vehiculo,
            createVehiculoRotadoIcon(0),
            ANIMATION_SPEEDS.VEHICULO,
            () => {
              mvDel("vehiculo-mov");
              pDel("r-vehiculo");
              mDel("vehiculo-fin-escape");
              mSet("vehiculo-fin", incident.reten, createResultadoLPRIcon(true), `${v.placa} detenido`);
              log(`✅ VEHÍCULO DETENIDO en retén — ${v.tipo} ${v.modelo} bajo custodia`, "#10b981");
              log(`Folio ${incident.id}-${String(Date.now()).slice(-4)} — ${v.tipo} transferido a MP`, "#4b5563");
            },
            null,
            buildMilestones(incident.milestonesVehiculo, tpl),
            log,
            createVehiculoRotadoIcon   // rotateIcon: se llamará con el ángulo en cada frame
          );
        });
      });

      // 3. Confirmación LPR
      after(EVENT_DELAYS.LPR_CONFIRMACION, () => {
        log(`🔴 CONFIRMADO — ${v.placa} registrado en REPUVE con denuncia activa de robo`, "#dc2626");
        log("Alerta enviada a todas las unidades del cuadrante Centro Histórico", "#a5f3fc");
      });

      // 4. Patrulla — velocidad calculada para llegada simultánea con el vehículo
      after(EVENT_DELAYS.PATRULLA2_DESPACHADA, () => {
        pSet("r-p2", routes.intercepta, ROUTE_COLORS.PATRULLA, false, 5);
        fly(patrol.base[0], patrol.base[1], 16);
        log(`${patrol.nombre} despachada — en ruta al retén`, "#60a5fa");

        after(EVENT_DELAYS.PATRULLA2_START, () => {
          // Calcular velocidad dinámica para que patrulla y vehículo lleguen al mismo tiempo
          const vehiculoStart   = EVENT_DELAYS.VEHICULO_MOVIMIENTO + 2000;
          const patrollaStart   = EVENT_DELAYS.PATRULLA2_DESPACHADA + EVENT_DELAYS.PATRULLA2_START;
          const ptsVehiculo     = routes.vehiculo.length;
          const ptsIntercepta   = routes.intercepta.length;
          const duracionVehiculo = ANIMATION_SPEEDS.VEHICULO * (ptsVehiculo - 1);
          const tiempoRestante   = duracionVehiculo - (patrollaStart - vehiculoStart);
          const velPatrulla      = Math.max(50, Math.round(tiempoRestante / Math.max(1, ptsIntercepta - 1)));

          mvAdd(
            "patrol2",
            routes.intercepta,
            createPatrullaRotadoIcon(0, patrol.nombre),
            velPatrulla,
            () => {
              mvDel("patrol2");
              pDel("r-p2");
              mSet("p2-fin", incident.reten, createPatrullaIcon(false, patrol.nombre), `${patrol.nombre} en retén`);
              log(`✅ ${patrol.nombre} en posición — retén asegurado`, "#10b981");
            },
            null,
            buildMilestones(incident.milestonesPatrulla, tpl),
            log,
            (angleDeg) => createPatrullaRotadoIcon(angleDeg, patrol.nombre)
          );
        });
      });

      // 5. Retén desplegado
      after(EVENT_DELAYS.RETEN_DESPLEGADO, () => {
        mSet("reten", incident.reten, createRetenIcon(), "Retén Vehicular");
        fly(incident.reten[0], incident.reten[1], 17);
        log("🚧 RETÉN DESPLEGADO — vía bloqueada, unidades posicionadas", "#dc2626");
      });

      after(EVENT_DELAYS.CICLO_COMPLETADO_FOTOMULTA ?? EVENT_DELAYS.CICLO_COMPLETADO, () =>
        log(APP_CONFIG.missionCompletedText, "#4b5563")
      );
    },
  },
];
