import { useEffect } from "react";
import { useMap } from "react-leaflet";

/**
 * Componente sin render que escala los iconos del mapa según el nivel de zoom.
 * Zoom in → iconos más grandes, Zoom out → iconos más pequeños.
 *
 * Funciona actualizando la variable CSS --icon-scale en el contenedor del mapa.
 * Los iconos con [data-zoom-icon] aplican transform: scale(var(--icon-scale)).
 */

const BASE_ZOOM = 15;       // Nivel de zoom "normal" donde scale = 1
const MIN_SCALE = 0.35;     // Escala mínima (zoom muy alejado)
const MAX_SCALE = 1.6;      // Escala máxima (zoom muy cercano)
const SCALE_FACTOR = 0.18;  // Cuánto cambia la escala por nivel de zoom

function computeScale(zoom) {
  const delta = zoom - BASE_ZOOM;
  const raw = 1 + delta * SCALE_FACTOR;
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, raw));
}

export default function ZoomScaler() {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const container = map.getContainer();

    const update = () => {
      const z = map.getZoom();
      container.style.setProperty("--icon-scale", computeScale(z));
    };

    // Set initial scale
    update();

    // Update on every zoom change
    map.on("zoomend", update);
    return () => map.off("zoomend", update);
  }, [map]);

  return null;
}
