import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";

export default function FlyTo({ target }) {
  const map = useMap();
  const prev = useRef("");

  useEffect(() => {
    if (!target) return;
    const key = target.join(",");
    if (key === prev.current) return;
    prev.current = key;
    map.flyTo([target[0], target[1]], target[2] || 15, {
      duration: 1.5,
      easeLinearity: 0.3,
    });
  }, [target, map]);

  return null;
}
