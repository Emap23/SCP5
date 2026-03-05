export default function Legend() {
  const legendItems = [
    { color: "#dc2626", label: "Ruta patrulla",    dashed: false },
    { color: "#10b981", label: "Ruta drone",        dashed: true  },
    { color: "#f59e0b", label: "Vehículo robado",   dashed: false },
    { color: "#3b82f6", label: "Intercepción",      dashed: false },
    { color: "#a78bfa", label: "Patrullaje drone",   dashed: true  },
    { color: "#0ea5e9", label: "LPR Móvil",         dashed: true  },
    { color: "#ef4444", label: "Despacho a alarma",  dashed: true  },
  ];

  const rangeItems = [
    { color: "#a78bfa", label: "Rango drone" },
    { color: "#0891b2", label: "Rango LPR" },
    { color: "#3b82f6", label: "Rango oficial" },
    { color: "#dc2626", label: "Rango patrulla" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        top: 96,
        left: 24,
        zIndex: 1200,
        background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
        border: "1px solid #1a1a1a",
        borderTop: "2px solid #dc2626",
        borderRadius: 0,
        padding: "14px 18px",
        boxShadow: "0 8px 40px rgba(0,0,0,.9)",
        minWidth: 190,
        maxHeight: "calc(100vh - 120px)",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          color: "#ffffff",
          fontSize: 9,
          fontWeight: 800,
          letterSpacing: 2,
          marginBottom: 10,
          fontFamily: "'Inter', system-ui, sans-serif",
          textTransform: "uppercase",
          borderBottom: "1px solid #1a1a1a",
          paddingBottom: 7,
        }}
      >
        LEYENDA DE RUTAS
      </div>
      {legendItems.map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 7,
          }}
        >
          <svg width="28" height="8">
            <line
              x1="2"
              y1="4"
              x2="24"
              y2="4"
              stroke={item.color}
              strokeWidth="2"
              strokeDasharray={item.dashed ? "5 3" : undefined}
              strokeLinecap="round"
            />
            <polygon points="22,1 26,4 22,7" fill={item.color} />
          </svg>
          <span
            style={{
              color: "#666666",
              fontSize: 10,
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            {item.label}
          </span>
        </div>
      ))}

      <div
        style={{
          color: "#ffffff",
          fontSize: 9,
          fontWeight: 800,
          letterSpacing: 2,
          marginTop: 10,
          marginBottom: 8,
          fontFamily: "'Inter', system-ui, sans-serif",
          textTransform: "uppercase",
          borderTop: "1px solid #1a1a1a",
          borderBottom: "1px solid #1a1a1a",
          padding: "7px 0",
        }}
      >
        ÁREAS DE COBERTURA
      </div>
      {rangeItems.map((item, i) => (
        <div
          key={`r-${i}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 7,
          }}
        >
          <div style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: `${item.color}22`,
            border: `1.5px dashed ${item.color}`,
            flexShrink: 0,
          }} />
          <span
            style={{
              color: "#666666",
              fontSize: 10,
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
