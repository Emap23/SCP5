/**
 * Datos operativos del SCP — unidades, incidentes de alarma y LPR.
 *
 * Para añadir nuevos incidentes basta con agregar objetos a
 * INCIDENTES_ALARMA o INCIDENTES_LPR.  El sistema elige uno aleatoriamente
 * cada vez que se ejecuta el escenario correspondiente.
 *
 * ── Plantillas de mensaje ─────────────────────────────────────────────────────
 *   Alarma:   {unidad}       nombre de la patrulla
 *             {unidadDrone}  nombre del drone
 *             {direccion}    dirección del ciudadano
 *   LPR:      {placa}        placa del vehículo
 *             {tipo}         tipo de vehículo (Sedán, SUV…)
 *             {modelo}       modelo del vehículo
 *             {color}        color del vehículo
 *             {unidad}       nombre de la patrulla interceptora
 *             {vialidadFijo} vialidad donde está el LPR fijo
 *             {vialidadMovil}vialidad donde está el LPR móvil
 */

// ── Unidades operativas ────────────────────────────────────────────────────────
export const UNIDADES = [
  { id: "SCP-01", nombre: "Patrulla SCP-01", tipo: "patrulla", base: [19.04520, -98.20110] },
  { id: "INT-02", nombre: "Patrulla INT-02",  tipo: "patrulla", base: [19.04180, -98.20650] },
  { id: "SCP-03", nombre: "Patrulla SCP-03",  tipo: "patrulla", base: [19.04300, -98.20800] },
  { id: "C5-D01", nombre: "Drone C5-D01",     tipo: "drone",    base: [19.04610, -98.20280] },
  { id: "C5-D02", nombre: "Drone C5-D02",     tipo: "drone",    base: [19.04800, -98.20050] },
];

/** Centro de mando — posición fija */
export const DELEGACION = [19.04320, -98.19820];

// ── Incidentes de Alarma Vecinal ───────────────────────────────────────────────
// Cada objeto define un incidente independiente con sus propias coordenadas,
// unidades asignadas y mensajes de progreso.
export const INCIDENTES_ALARMA = [
  {
    id: "AV-01",
    ciudadano: {
      coords: [19.04780, -98.20490],
      direccion: "Avenida Reforma esq. Calle 11 Sur",
    },
    unidadPatrullaId: "SCP-01",
    unidadDroneId: "C5-D01",
    milestones: [
      { pct: 20, msg: "{unidad} avanzando por Avenida 3 Poniente con dirección norte" },
      { pct: 50, msg: "{unidad} en Avenida 3 Poniente — a mitad de trayecto" },
      { pct: 72, msg: "{unidad} incorporándose a Calle 11 Sur" },
      { pct: 83, msg: "{unidad} sobre Avenida Reforma — ciudadano a 150m" },
    ],
    milestonesDrone: [
      { pct: 40, msg: "{unidadDrone} sobrevolando Zócalo de Puebla — cámara térmica activa" },
      { pct: 75, msg: "{unidadDrone} identifica ciudadano — imagen enviada a sala de mando" },
    ],
  },
  {
    id: "AV-02",
    ciudadano: {
      coords: [19.04950, -98.20650],
      direccion: "Calle 16 de Septiembre esq. Avenida 5 Poniente",
    },
    unidadPatrullaId: "INT-02",
    unidadDroneId: "C5-D01",
    milestones: [
      { pct: 25, msg: "{unidad} avanzando hacia zona norte por Avenida 14 Poniente" },
      { pct: 55, msg: "{unidad} sobre Calle 16 de Septiembre — ciudadano a 300m" },
      { pct: 85, msg: "{unidad} identificando ubicación exacta en {direccion}" },
    ],
    milestonesDrone: [
      { pct: 35, msg: "{unidadDrone} sobrevolando área del incidente — activando cámara" },
      { pct: 70, msg: "{unidadDrone} localiza ciudadano — coordenadas confirmadas" },
    ],
  },
  {
    id: "AV-03",
    ciudadano: {
      coords: [19.04200, -98.20850],
      direccion: "Calle 5 de Mayo esq. Avenida 10 Poniente",
    },
    unidadPatrullaId: "SCP-03",
    unidadDroneId: "C5-D02",
    milestones: [
      { pct: 30, msg: "{unidad} saliendo hacia el cuadrante poniente" },
      { pct: 55, msg: "{unidad} en Calle 5 de Mayo — cruzando Avenida 10 Poniente" },
      { pct: 80, msg: "{unidad} aproximándose al ciudadano en {direccion}" },
    ],
    milestonesDrone: [
      { pct: 45, msg: "{unidadDrone} sobrevolando sector poniente — imágenes en vivo" },
      { pct: 80, msg: "{unidadDrone} confirma ciudadano en espera — posición marcada" },
    ],
  },
];

// ── Incidentes de LPR / Vehículo Robado ────────────────────────────────────────
// Cada objeto define un vehículo distinto con su propia ruta de escape y retén.
export const INCIDENTES_LPR = [
  {
    id: "LPR-01",
    vehiculo: {
      placa: "ABC-123-D",
      tipo: "Sedán",
      modelo: "Honda Civic",
      color: "rojo",
    },
    inicio: [19.03620, -98.20950],
    reten:  [19.04950, -98.19720],
    lprFijo:  { coords: [19.04420, -98.20720], vialidad: "Boulevard 5 de Mayo" },
    lprMovil: { coords: [19.04010, -98.20380], vialidad: "Avenida 15 Poniente" },
    unidadPatrullaId: "INT-02",
    milestonesVehiculo: [
      { pct: 3,  msg: "Vehículo {placa} ingresando a Av. Manuel Espinosa Yglesias — acelerando" },
      { pct: 26, msg: "Vehículo {placa} gira a Boulevard Héroes del 5 de Mayo — intenta evadir" },
      { pct: 50, msg: "Vehículo {placa} en Boulevard Héroes — LPR Móvil confirma placa" },
      { pct: 78, msg: "Vehículo {placa} incorporándose a Avenida 12 Oriente — retén a 700m" },
      { pct: 90, msg: "Vehículo {placa} sobre Avenida 12 Oriente — retén activo, sin escape" },
    ],
    milestonesPatrulla: [
      { pct: 10, msg: "{unidad} en Calle 11 Sur — sirenas activas, despejando vía" },
      { pct: 53, msg: "{unidad} incorporándose a Avenida 14 Poniente hacia el retén" },
      { pct: 90, msg: "{unidad} en Avenida 12 Oriente — cerrando vía de escape norte" },
    ],
  },
  {
    id: "LPR-02",
    vehiculo: {
      placa: "XYZ-456-B",
      tipo: "SUV",
      modelo: "Toyota RAV4",
      color: "negro",
    },
    inicio: [19.03800, -98.21000],
    reten:  [19.04900, -98.19800],
    lprFijo:  { coords: [19.04420, -98.20720], vialidad: "Boulevard 5 de Mayo" },
    lprMovil: { coords: [19.04300, -98.20500], vialidad: "Avenida 14 Poniente" },
    unidadPatrullaId: "SCP-01",
    milestonesVehiculo: [
      { pct: 20, msg: "Vehículo {placa} ({tipo} {color}) detectado — velocidad elevada" },
      { pct: 45, msg: "Vehículo {placa} continúa por {vialidadFijo} — LPR alerta a unidades" },
      { pct: 65, msg: "LPR Móvil confirma {placa} en {vialidadMovil} — unidades convergen" },
      { pct: 85, msg: "Vehículo {placa} se aproxima al retén — barrera desplegada" },
    ],
    milestonesPatrulla: [
      { pct: 25, msg: "{unidad} en ruta al retén — sirenas activas" },
      { pct: 60, msg: "{unidad} sobre {vialidadMovil} — retén a 400m" },
      { pct: 80, msg: "{unidad} cerrando vía de escape — posición asegurada" },
    ],
  },
  {
    id: "LPR-03",
    vehiculo: {
      placa: "MNP-789-C",
      tipo: "Camioneta",
      modelo: "Nissan NP300",
      color: "blanco",
    },
    inicio: [19.03900, -98.20600],
    reten:  [19.04850, -98.19900],
    lprFijo:  { coords: [19.04420, -98.20720], vialidad: "Boulevard 5 de Mayo" },
    lprMovil: { coords: [19.04200, -98.20200], vialidad: "Avenida 12 Poniente" },
    unidadPatrullaId: "SCP-03",
    milestonesVehiculo: [
      { pct: 25, msg: "Vehículo {placa} ({modelo}) en Av. Reforma norte — velocidad elevada" },
      { pct: 50, msg: "Vehículo {placa} confirmado por LPR fijo en {vialidadFijo}" },
      { pct: 70, msg: "Vehículo {placa} sobre {vialidadFijo} — retén en posición" },
      { pct: 88, msg: "Vehículo {placa} incorporándose a zona de retén — captura inminente" },
    ],
    milestonesPatrulla: [
      { pct: 20, msg: "{unidad} interceptando ruta del vehículo — sirenas activadas" },
      { pct: 55, msg: "{unidad} sobre {vialidadMovil} — bloqueando salida norte" },
      { pct: 80, msg: "{unidad} en posición de retén — listo para intercepción" },
    ],
  },
];
