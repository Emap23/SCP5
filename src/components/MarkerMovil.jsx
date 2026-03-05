import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

/**
 * Marcador que se mueve a lo largo de una ruta con movimiento completamente fluido
 * usando requestAnimationFrame + interpolación lineal entre segmentos.
 *
 * Props:
 *   ruta          [lat,lng][]                      — puntos de la ruta
 *   icon          L.Icon                           — icono inicial
 *   iconFinal     L.Icon|null                      — icono que se aplica al primer tick
 *   vel           number                           — ms por punto (define duración total)
 *   onComplete    () => void                       — callback al llegar al final
 *   milestones    { pct: number, label: string }[] — disparos en % de ruta con etiqueta
 *   onProgress    (label: string) => void          — callback al pasar por un milestone
 *   rotateIcon    (angleDeg: number) => L.Icon     — si se provee, rota el icono según rumbo
 */
export default function MarkerMovil({
  ruta,
  icon,
  iconFinal = null,
  vel = 1000,
  onComplete,
  milestones = [],
  onProgress,
  rotateIcon = null,   // función (angleDeg) => L.Icon para rotación dinámica
}) {
  const map       = useMap();
  const markerRef = useRef(null);
  const rafRef    = useRef(null);

  useEffect(() => {
    if (!ruta?.length || !map) return;

    // Crear marcador en el primer punto
    markerRef.current = L.marker(ruta[0], { icon });
    markerRef.current.addTo(map);

    // Cambiar al icono final inmediatamente (patrulla → oficial en movimiento)
    if (iconFinal) markerRef.current.setIcon(iconFinal);

    const total         = ruta.length;
    const segDuration   = vel;
    const totalDuration = segDuration * (total - 1);

    // Último ángulo aplicado — evita setIcon innecesarios
    let lastAngle = null;

    // Pre-calcular los índices de milestone para dispararlos exactamente una vez
    const pending = milestones.map(m => ({
      pct:   m.pct,
      label: m.label,
      fired: false,
    }));

    let startTime = null;

    /**
     * Calcula el bearing geográfico (en grados, 0=norte, 90=este) entre dos puntos [lat,lng].
     */
    function bearing(a, b) {
      const lat1 = (a[0] * Math.PI) / 180;
      const lat2 = (b[0] * Math.PI) / 180;
      const dLng = ((b[1] - a[1]) * Math.PI) / 180;
      const y = Math.sin(dLng) * Math.cos(lat2);
      const x =
        Math.cos(lat1) * Math.sin(lat2) -
        Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
      return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
    }

    function frame(now) {
      if (!startTime) startTime = now;

      const elapsed = now - startTime;
      const t = Math.min(elapsed / totalDuration, 1);

      const floatIdx = t * (total - 1);
      const segIdx   = Math.floor(floatIdx);
      const segT     = floatIdx - segIdx;

      let curPos;
      if (segIdx < total - 1) {
        const a = ruta[segIdx];
        const b = ruta[segIdx + 1];
        curPos = [
          a[0] + (b[0] - a[0]) * segT,
          a[1] + (b[1] - a[1]) * segT,
        ];
        markerRef.current?.setLatLng(curPos);

        // Rotar el icono según el rumbo hacia el siguiente punto
        if (rotateIcon) {
          const angle = Math.round(bearing(a, b));
          if (lastAngle === null || Math.abs(angle - lastAngle) >= 3) {
            lastAngle = angle;
            markerRef.current?.setIcon(rotateIcon(angle));
          }
        }
      } else {
        curPos = ruta[total - 1];
        markerRef.current?.setLatLng(curPos);
      }

      // Disparar milestones
      if (onProgress) {
        const pctNow = t * 100;
        for (const m of pending) {
          if (!m.fired && pctNow >= m.pct) {
            m.fired = true;
            onProgress(m.label);
          }
        }
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        onComplete?.();
      }
    }

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (markerRef.current) {
        map.removeLayer(markerRef.current);
        markerRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruta, icon, iconFinal, vel, onComplete, map, rotateIcon]);

  return null;
}
