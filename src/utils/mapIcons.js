import L from "leaflet";

// ── Importar iconos PNG ──────────────────────────────────────────────────────
import imgCiudadano        from "../assets/iconos/CIUDADANO.png";
import imgAlertaCiudadano  from "../assets/iconos/ALERTACIUDADANO.png";
import imgCiudadanoPaloma  from "../assets/iconos/CiudadanoPaloma.png";
import imgOficial          from "../assets/iconos/OFICIAL.png";
import imgPatrulla         from "../assets/iconos/PATRULLA.png";
import imgDrone            from "../assets/iconos/DRONE.png";
import imgLPRFijo          from "../assets/iconos/LPR_Fijo.png";
import imgLPRMovil         from "../assets/iconos/LPR_Movil.png";
import imgSCP              from "../assets/iconos/SCP.png";
import imgPalomita         from "../assets/iconos/PALOMITA.png";
import imgTacheRojo        from "../assets/iconos/TACHEROJO.png";
import imgReten            from "../assets/iconos/reten.png";
import imgVehiculoRobado   from "../assets/iconos/AUTO ROBADO.png";

// ── Helper base ──────────────────────────────────────────────────────────────
const createDivIcon = (html, width, height, anchorX, anchorY) =>
  L.divIcon({
    html,
    className: "",
    iconSize: [width, height],
    iconAnchor: [anchorX ?? width / 2, anchorY ?? height],
  });

// El contenedor usa overflow:visible e iconSize ancho para que la etiqueta
// nunca quede recortada por Leaflet aunque sea más ancha que la imagen.
const BADGE_WIDTH = 160; // ancho reservado para la etiqueta (px)

const createPngIcon = (src, size = 83, label = "", badgeColor = "#dc2626", extraStyle = "") => {
  const badge = label
    ? `<div style="
        display:inline-block;
        background:${badgeColor};color:#fff;font-size:10px;font-weight:800;
        padding:3px 10px;border-radius:3px;margin-top:4px;font-family:monospace;
        letter-spacing:1px;white-space:nowrap;
        box-shadow:0 0 10px ${badgeColor}99;">
        ${label}
      </div>`
    : "";

  const containerW = Math.max(size, BADGE_WIDTH);
  const totalHeight = size + (label ? 26 : 0);

  return createDivIcon(
    `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.7));${extraStyle}">
       <img src="${src}" width="${size}" height="${size}"
            style="display:block;margin:0 auto;object-fit:contain;" />
       ${badge}
     </div>`,
    containerW,
    totalHeight,
    containerW / 2,
    totalHeight
  );
};

// ── Iconos de Ciudadano ───────────────────────────────────────────────────────
export const createCiudadanoIcon = (estado = "normal") => {
  switch (estado) {
    case "alert":
      return createPngIcon(
        imgAlertaCiudadano,
        91,
        "¡EMERGENCIA!",
        "#dc2626",
        "animation:sos-pulse 0.8s ease infinite alternate;"
      );
    case "attended":
      return createPngIcon(imgCiudadanoPaloma, 91, "ATENDIDO", "#10b981");
    default:
      return createPngIcon(imgCiudadano, 83);
  }
};

// ── Iconos de Patrulla / Oficial ─────────────────────────────────────────────
export const createPatrullaIcon = (enCamino = false, unitLabel = "") => {
  const imgSize = 83;
  const containerW = Math.max(imgSize, BADGE_WIDTH);

  if (enCamino) {
    const sirenaHTML = `
      <div style="display:flex;gap:4px;justify-content:center;margin-bottom:3px">
        <svg width="14" height="9" style="animation:siren-flash 0.6s ease infinite alternate">
          <rect width="14" height="9" rx="2" fill="#dc2626"/>
        </svg>
        <svg width="14" height="9" style="animation:siren-flash 0.6s ease infinite alternate-reverse">
          <rect width="14" height="9" rx="2" fill="#2563eb"/>
        </svg>
      </div>`;

    const sirenaH = 16;
    const badgeH  = 26;
    const totalH  = sirenaH + imgSize + badgeH;

    return createDivIcon(
      `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.7))">
         ${sirenaHTML}
         <img src="${imgOficial}" width="${imgSize}" height="${imgSize}"
              style="display:block;margin:0 auto;object-fit:contain;" />
         <div style="display:inline-block;background:#1d4ed8;color:#fff;font-size:10px;font-weight:800;
           padding:3px 10px;border-radius:3px;margin-top:4px;font-family:monospace;
           letter-spacing:1px;white-space:nowrap;box-shadow:0 0 10px #1d4ed899;">${unitLabel || "OFICIAL"}</div>
       </div>
       <style>
         @keyframes siren-flash {
           0%{opacity:1;transform:scale(1)}
           100%{opacity:0.3;transform:scale(0.9)}
         }
       </style>`,
      containerW,
      totalH,
      containerW / 2,
      totalH
    );
  }

  const totalH = imgSize + 26;
  return createDivIcon(
    `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.7))">
       <img src="${imgPatrulla}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:contain;" />
       <div style="display:inline-block;background:#1d4ed8;color:#fff;font-size:10px;font-weight:800;
         padding:3px 10px;border-radius:3px;margin-top:4px;font-family:monospace;
         letter-spacing:1px;white-space:nowrap;box-shadow:0 0 10px #1d4ed899;">${unitLabel || "SCP-PATRULLA"}</div>
     </div>`,
    containerW,
    totalH,
    containerW / 2,
    totalH
  );
};

// ── Icono de Patrulla rotada ──────────────────────────────────────────────────
export const createPatrullaRotadoIcon = (angleDeg = 0, unitLabel = "") => {
  const imgSize = 83;
  const containerW = Math.max(imgSize, BADGE_WIDTH);
  const sirenaH = 16;
  const badgeH  = 26;
  const total   = sirenaH + imgSize + badgeH;

  const sirenaHTML = `
    <div style="display:flex;gap:4px;justify-content:center;margin-bottom:3px">
      <svg width="14" height="9" style="animation:siren-flash 0.6s ease infinite alternate">
        <rect width="14" height="9" rx="2" fill="#dc2626"/>
      </svg>
      <svg width="14" height="9" style="animation:siren-flash 0.6s ease infinite alternate-reverse">
        <rect width="14" height="9" rx="2" fill="#2563eb"/>
      </svg>
    </div>`;

  return createDivIcon(
    `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.85))">
       ${sirenaHTML}
       <img src="${imgPatrulla}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:contain;
                   transform:rotate(${angleDeg}deg);transition:transform 0.15s linear;" />
       <div style="display:inline-block;background:#1d4ed8;color:#fff;font-size:10px;font-weight:800;
         padding:3px 10px;border-radius:3px;margin-top:4px;font-family:monospace;
         letter-spacing:1px;white-space:nowrap;box-shadow:0 0 10px #1d4ed899;">
         ${unitLabel || "PATRULLA"}
       </div>
     </div>
     <style>
       @keyframes siren-flash {
         0%{opacity:1;transform:scale(1)}
         100%{opacity:0.3;transform:scale(0.9)}
       }
     </style>`,
    containerW,
    total,
    containerW / 2,
    sirenaH + imgSize / 2
  );
};

// ── Icono de Drone ────────────────────────────────────────────────────────────
export const createDroneIcon = (unitLabel = "DRONE") =>
  createPngIcon(imgDrone, 97, unitLabel, "#7c3aed");

// ── Icono de Vehículo Robado ──────────────────────────────────────────────────
export const createVehiculoIcon = (robado = false) => {
  const imgSize = 91;
  const containerW = Math.max(imgSize, BADGE_WIDTH);

  if (robado) {
    const totalH = 26 + imgSize; // badge arriba + imagen
    return createDivIcon(
      `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.8));
            animation:vehicle-alert 0.6s ease infinite alternate">
         <div style="display:inline-block;background:#f97316;color:#fff;font-size:10px;font-weight:800;
           padding:3px 10px;border-radius:3px;margin-bottom:4px;font-family:monospace;
           letter-spacing:0.5px;white-space:nowrap;box-shadow:0 0 14px #f9731688">⚠ VEHÍCULO ROBADO</div>
         <img src="${imgVehiculoRobado}" width="${imgSize}" height="${imgSize}"
              style="display:block;margin:0 auto;object-fit:cover;border-radius:4px;" />
       </div>
       <style>
         @keyframes vehicle-alert {
           0%{transform:translateX(-2px)}
           100%{transform:translateX(2px)}
         }
       </style>`,
      containerW,
      totalH,
      containerW / 2,
      totalH
    );
  }
  return createPngIcon(imgVehiculoRobado, 83);
};

export const createVehiculoRotadoIcon = (angleDeg = 0) => {
  const imgSize = 91;
  const containerW = Math.max(imgSize, BADGE_WIDTH);
  const totalH = imgSize + 26;
  return createDivIcon(
    `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.85))">
       <img src="${imgVehiculoRobado}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:contain;
                   transform:rotate(${angleDeg}deg);transition:transform 0.15s linear;" />
       <div style="display:inline-block;background:#f97316;color:#fff;font-size:10px;font-weight:800;
         padding:3px 10px;border-radius:3px;margin-top:4px;font-family:monospace;
         letter-spacing:0.5px;white-space:nowrap;box-shadow:0 0 14px #f9731688">
         ⚠ VEHÍCULO ROBADO
       </div>
     </div>`,
    containerW,
    totalH,
    containerW / 2,
    imgSize / 2
  );
};

// ── Iconos LPR ────────────────────────────────────────────────────────────────
export const createLPRIcon = (movil = false) =>
  createPngIcon(
    movil ? imgLPRMovil : imgLPRFijo,
    94,
    `LPR ${movil ? "MÓVIL" : "FIJO"}`,
    movil ? "#0284c7" : "#0891b2"
  );

// ── Icono de Delegación C5 ────────────────────────────────────────────────────
export const createDelegacionIcon = () =>
  createPngIcon(imgSCP, 104, "C5 PUEBLA", "#dc2626");

// ── Icono de Retén ────────────────────────────────────────────────────────────
export const createRetenIcon = () => {
  const imgSize = 104;
  const containerW = Math.max(imgSize, BADGE_WIDTH);
  const totalH = imgSize + 26;
  return createDivIcon(
    `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 6px 12px rgba(0,0,0,0.8));
          animation:reten-pulse 1s ease infinite alternate">
       <img src="${imgReten}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:cover;border-radius:4px;" />
       <div style="display:inline-block;background:#dc2626;color:#fff;font-size:10px;font-weight:900;
         padding:3px 12px;border-radius:3px;margin-top:4px;font-family:monospace;
         letter-spacing:1px;white-space:nowrap;box-shadow:0 0 16px #dc262688">RETÉN ACTIVO</div>
     </div>
     <style>
       @keyframes reten-pulse{0%{transform:scale(1)}100%{transform:scale(1.05)}}
     </style>`,
    containerW,
    totalH,
    containerW / 2,
    totalH
  );
};

// ── Offset de posición ────────────────────────────────────────────────────────
export const offsetLatLng = (pos, dir = "right", delta = 0.00035) => {
  const sign = dir === "right" ? 1 : -1;
  return [pos[0], pos[1] + sign * delta];
};

// ── Resultado LPR ─────────────────────────────────────────────────────────────
export const createResultadoLPRIcon = (capturado) => {
  const src   = capturado ? imgPalomita : imgTacheRojo;
  const label = capturado ? "CAPTURADO" : "ESCAPÓ";
  const color = capturado ? "#10b981" : "#dc2626";
  const imgSize = 97;
  const containerW = Math.max(imgSize, BADGE_WIDTH);
  const totalH = imgSize + 26;
  return createDivIcon(
    `<div data-zoom-icon style="width:${containerW}px;text-align:center;overflow:visible;filter:drop-shadow(0 4px 10px rgba(0,0,0,0.8));
          animation:resultado-pop 0.4s cubic-bezier(0.175,0.885,0.32,1.275) both">
       <img src="${src}" width="${imgSize}" height="${imgSize}"
            style="display:block;margin:0 auto;object-fit:contain;" />
       <div style="display:inline-block;background:${color};color:#fff;font-size:10px;font-weight:900;
         padding:3px 12px;border-radius:3px;margin-top:4px;font-family:monospace;
         letter-spacing:1.5px;white-space:nowrap;box-shadow:0 0 18px ${color}99">${label}</div>
     </div>
     <style>
       @keyframes resultado-pop{
         0%{transform:scale(0);opacity:0}
         100%{transform:scale(1);opacity:1}
       }
       @keyframes sos-pulse{
         0%{transform:scale(1)}
         100%{transform:scale(1.1)}
       }
     </style>`,
    containerW,
    totalH,
    containerW / 2,
    totalH
  );
};
