import { useCallback } from "react";

export default function useLogger(setMsgs) {
  const getTimestamp = () => {
    const n = new Date();
    return `${String(n.getHours()).padStart(2, "0")}:${String(
      n.getMinutes()
    ).padStart(2, "0")}:${String(n.getSeconds()).padStart(2, "0")}`;
  };

  const log = useCallback(
    (text, color = "#a5f3fc") => {
      setMsgs((prev) => [...prev, { x: text, c: color, t: getTimestamp() }]);
    },
    [setMsgs]
  );

  return log;
}
