# API TÉCNICA - C5-DIAGRAMA

Documentación de referencia para desarrolladores del sistema C5-Diagrama.

---

## 📦 Módulo: `mapIcons.js`

### Función: `createDivIcon(html, width, height, anchorX, anchorY)`

Crea un icono personalizado de Leaflet con HTML.

**Parámetros:**
- `html` (string): HTML del icono (puede incluir SVG, CSS inline, etc.)
- `width` (number): Ancho del icono en píxeles
- `height` (number): Alto del icono en píxeles
- `anchorX` (number, opcional): Posición X del ancla (por defecto: `width / 2`)
- `anchorY` (number, opcional): Posición Y del ancla (por defecto: `height`)

**Retorna:** `L.divIcon`

**Ejemplo:**
```javascript
const miIcono = createDivIcon(
  '<div style="color:red">🚔</div>',
  40,
  40,
  20,  // ancla en el centro horizontal
  40   // ancla en la parte inferior
);
```

---

### Función: `createPatrullaIcon(sirena = false)`

Crea icono de patrulla policial.

**Parámetros:**
- `sirena` (boolean): Si es `true`, muestra luces animadas

**Retorna:** `L.divIcon`

**Dimensiones:**
- Con sirena: 70×70px
- Sin sirena: 70×62px

**Características:**
- Vehículo policial completo con ventanas, llantas
- Badge "POLICÍA"
- Número de unidad aleatorio: SCP-01 a SCP-99
- Animación `siren-flash` (si sirena = true)

**Ejemplo:**
```javascript
// Patrulla con sirenas encendidas
const patrullaActiva = createPatrullaIcon(true);

// Patrulla estacionada
const patrullaQuieta = createPatrullaIcon(false);
```

---

### Función: `createCiudadanoIcon(estado = "normal")`

Crea icono de ciudadano con estados.

**Parámetros:**
- `estado` (string): `"normal"` | `"alert"` | `"attended"`

**Retorna:** `L.divIcon`

**Estados:**

| Estado | Color | Etiqueta | Animación |
|--------|-------|----------|-----------|
| `"normal"` | Azul `#3b82f6` | Sin etiqueta | No |
| `"alert"` | Rojo `#dc2626` | "¡EMERGENCIA!" | `sos-pulse` + ondas |
| `"attended"` | Verde `#10b981` | "ATENDIDO" | No |

**Dimensiones:**
- Con etiqueta: 50×75px
- Sin etiqueta: 50×50px

**Ejemplo:**
```javascript
const ciudadanoNormal = createCiudadanoIcon("normal");
const emergencia = createCiudadanoIcon("alert");
const atendido = createCiudadanoIcon("attended");
```

---

### Función: `createDroneIcon()`

Crea icono de drone de vigilancia.

**Parámetros:** Ninguno

**Retorna:** `L.divIcon`

**Dimensiones:** 75×85px

**Características:**
- 4 hélices rotatorias independientes
- Animación `propeller-spin` (0.3s por rotación)
- Efecto hover vertical (6px)
- Cámara verde con LED rojo parpadeante
- Etiqueta: "DRONE C5-D01"

**Animaciones CSS:**
```css
@keyframes drone-hover {
  0% { transform: translateY(0px); }
  100% { transform: translateY(-6px); }
}
@keyframes propeller-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

**Ejemplo:**
```javascript
const drone = createDroneIcon();
```

---

### Función: `createVehiculoIcon(robado = false)`

Crea icono de vehículo civil o robado.

**Parámetros:**
- `robado` (boolean): Si es `true`, muestra como vehículo robado

**Retorna:** `L.divIcon`

**Dimensiones:**
- Robado: 90×70px
- Normal: 90×50px

**Diferencias:**

| Característica | Normal | Robado |
|----------------|--------|--------|
| Color | Gris `#374151` | Rojo oscuro `#7f1d1d` |
| Placa | "PUE-001" | "PUE-ROB" |
| Luces | Amarillas | Rojas |
| Etiqueta | No | "⚠️ VEHÍCULO ROBADO" |
| Animación | No | `vehicle-alert` (temblor) |
| Ondas | No | Sí (expansivas) |

**Ejemplo:**
```javascript
const autoNormal = createVehiculoIcon(false);
const autoRobado = createVehiculoIcon(true);
```

---

### Función: `createLPRIcon(movil = false)`

Crea icono de cámara LPR (License Plate Recognition).

**Parámetros:**
- `movil` (boolean): Si es `true`, versión móvil (sin poste)

**Retorna:** `L.divIcon`

**Dimensiones:**
- Fijo: 70×75px
- Móvil: 70×65px

**Características:**
- Lente multi-capa azul
- Línea de escaneo animada (sube/baja)
- LED verde (izquierda) y rojo (derecha) parpadeantes
- Poste vertical (solo en modo fijo)

**Ejemplo:**
```javascript
const lprFijo = createLPRIcon(false);
const lprMovil = createLPRIcon(true);
```

---

### Función: `createDelegacionIcon()`

Crea icono de edificio C5.

**Parámetros:** Ninguno

**Retorna:** `L.divIcon`

**Dimensiones:** 90×95px

**Características:**
- Edificio de 3 pisos (9 ventanas azules)
- Techo triangular rojo
- Antena con luz parpadeante
- Escudo C5 central (rojo con blanco)
- Etiqueta: "C5 PUEBLA"

**Ejemplo:**
```javascript
const sede = createDelegacionIcon();
```

---

### Función: `createRetenIcon()`

Crea icono de retén policial.

**Parámetros:** Ninguno

**Retorna:** `L.divIcon`

**Dimensiones:** 85×70px

**Características:**
- 2 barricadas rojas horizontales
- 3 conos naranjas en el centro
- Luz amarilla parpadeante
- Animación `reten-pulse` (escala 1 → 1.05)
- Etiqueta: "🚧 RETÉN ACTIVO"

**Ejemplo:**
```javascript
const reten = createRetenIcon();
```

---

## 📦 Módulo: `routingService.js`

### Función: `calculateAllRoutes(coordinates)`

Calcula todas las rutas del sistema usando OSRM.

**Parámetros:**
- `coordinates` (object): Objeto con coordenadas de puntos de interés
  ```javascript
  {
    policia1: [lat, lng],
    ciudadano: [lat, lng],
    drone: [lat, lng],
    // ...
  }
  ```

**Retorna:** `Promise<object>` con estructura:
```javascript
{
  patrulla: [[lat, lng], [lat, lng], ...],
  drone: [[lat, lng], [lat, lng], ...],
  vehiculo: [[lat, lng], [lat, lng], ...],
  intercepta: [[lat, lng], [lat, lng], ...]
}
```

**Ejemplo:**
```javascript
const rutas = await calculateAllRoutes(COORDINATES);
console.log(rutas.patrulla.length); // Número de puntos en ruta
```

---

### Función: `fetchRoute(start, end)`

Consulta API de OSRM para calcular una ruta.

**Parámetros:**
- `start` (array): `[lat, lng]` origen
- `end` (array): `[lat, lng]` destino

**Retorna:** `Promise<array>` con coordenadas `[[lat, lng], ...]`

**API Endpoint:**
```
https://router.project-osrm.org/route/v1/driving/{lng},{lat};{lng},{lat}?geometries=geojson
```

**Ejemplo:**
```javascript
const ruta = await fetchRoute(
  [19.0358, -98.2014],  // Patrulla
  [19.0395, -98.2005]   // Emergencia
);
console.log(ruta); // [[19.0358, -98.2014], [19.0360, -98.2012], ...]
```

---

### Función: `getRoutesFromCache()`

Lee rutas guardadas en localStorage.

**Parámetros:** Ninguno

**Retorna:** `object | null`

**Ejemplo:**
```javascript
const rutasGuardadas = getRoutesFromCache();
if (rutasGuardadas) {
  console.log("Rutas encontradas en caché");
} else {
  console.log("Caché vacío, calcular rutas");
}
```

---

### Función: `saveRoutesToCache(routes)`

Guarda rutas en localStorage.

**Parámetros:**
- `routes` (object): Objeto con rutas calculadas

**Retorna:** `void`

**Key de localStorage:** `c5_routes_cache`

**Ejemplo:**
```javascript
const rutas = await calculateAllRoutes(COORDINATES);
saveRoutesToCache(rutas);
```

---

### Función: `simplifyRoute(coordinates, tolerance = 0.0002)`

Simplifica ruta eliminando puntos intermedios redundantes.

**Parámetros:**
- `coordinates` (array): Array de `[lat, lng]`
- `tolerance` (number): Tolerancia de simplificación (por defecto: 0.0002)

**Retorna:** `array` - Ruta simplificada

**Algoritmo:** Aproximación a Douglas-Peucker (cada N puntos)

**Ejemplo:**
```javascript
const rutaCompleta = [[...], [...], ...]; // 500 puntos
const rutaSimple = simplifyRoute(rutaCompleta, 0.0003);
console.log(rutaSimple.length); // ~100 puntos
```

---

## 📦 Módulo: `coordinates.js`

### Constante: `COORDINATES`

Coordenadas de todos los puntos de interés en Puebla.

**Tipo:** `object`

**Estructura:**
```javascript
export const COORDINATES = {
  delegacion: [lat, lng],      // Base C5
  policia1: [lat, lng],         // Patrulla 1
  policia2: [lat, lng],         // Patrulla 2
  ciudadano: [lat, lng],        // Punto de emergencia
  drone: [lat, lng],            // Drone (base)
  lprFijo: [lat, lng],          // Cámara LPR fija
  lprMovil: [lat, lng],         // LPR móvil
  robadoStart: [lat, lng],      // Inicio vehículo robado
  reten: [lat, lng],            // Punto de retén
};
```

**Ejemplo de uso:**
```javascript
import { COORDINATES } from './constants/coordinates';

const puntoEmergencia = COORDINATES.ciudadano;
console.log(puntoEmergencia); // [19.0395, -98.2005]
```

---

### Constante: `MAP_CENTER`

Centro inicial del mapa.

**Tipo:** `[number, number]`

**Valor:** `[19.0395, -98.2050]`

**Ejemplo:**
```javascript
<MapContainer center={MAP_CENTER} zoom={MAP_ZOOM}>
  ...
</MapContainer>
```

---

### Constante: `MAP_ZOOM`

Nivel de zoom inicial del mapa.

**Tipo:** `number`

**Valor:** `14`

**Niveles recomendados:**
- 13: Vista general de la zona
- 14: Vista estándar (por defecto)
- 15: Vista detallada de operaciones
- 16: Zoom cercano a marcadores

---

## 📦 Módulo: `animations.js`

### Constante: `ANIMATION_SPEEDS`

Velocidades de animación en milisegundos por punto de ruta.

**Tipo:** `object`

**Estructura:**
```javascript
export const ANIMATION_SPEEDS = {
  PATRULLA: 1200,      // ms/punto
  DRONE: 700,          // ms/punto - MÁS RÁPIDO
  VEHICULO: 1400,      // ms/punto - más lento (dramático)
  INTERCEPTA: 1300,    // ms/punto
};
```

**Cálculo de duración total:**
```javascript
const puntos = ruta.length;
const velocidad = ANIMATION_SPEEDS.PATRULLA;
const duracionSegundos = (puntos * velocidad) / 1000;
```

**Ejemplo:**
- Patrulla: 22 puntos × 1200ms = 26.4 segundos
- Drone: 12 puntos × 700ms = 8.4 segundos

---

### Constante: `ROUTE_COLORS`

Colores de las polilíneas (rutas) en el mapa.

**Tipo:** `object`

**Estructura:**
```javascript
export const ROUTE_COLORS = {
  PATRULLA: "#dc2626",      // Rojo institucional
  DRONE: "#10b981",         // Verde (contraste)
  VEHICULO: "#ef4444",      // Rojo brillante
  INTERCEPTA: "#dc2626",    // Rojo institucional
};
```

**Ejemplo de uso:**
```javascript
<Polyline 
  positions={rutaPatrulla}
  color={ROUTE_COLORS.PATRULLA}
  weight={5}
/>
```

---

### Constante: `EVENT_DELAYS`

Delays temporales para secuencia de eventos (milisegundos).

**Tipo:** `object`

**Estructura:**
```javascript
export const EVENT_DELAYS = {
  // Escenario 1: Alarma Vecinal
  CIUDADANO_ALERTA: 1500,
  PATRULLA_DESPACHADA: 3000,
  PATRULLA_START: 5500,
  DRONE_DESPACHADO: 4000,
  DRONE_START: 6000,
  CIUDADANO_ATENDIDO: 32000,
  
  // Escenario 2: LPR / Vehículo Robado
  LPR_ALERTA: 2000,
  VEHICULO_MOVIMIENTO: 7000,
  LPR_CONFIRMACION: 12000,
  PATRULLA2_DESPACHADA: 15000,
  PATRULLA2_START: 17000,
  RETEN_DESPLEGADO: 44000,
  VEHICULO_DETENIDO: 47000,
  
  // Final
  CICLO_COMPLETADO: 48000,
};
```

**Ejemplo de uso:**
```javascript
setTimeout(() => {
  log("🚔 Patrulla despachada");
}, EVENT_DELAYS.PATRULLA_DESPACHADA);
```

---

## 📦 Custom Hook: `useMapControls()`

Hook para controlar marcadores, polilíneas y marcadores móviles.

**Ubicación:** `src/hooks/useMapControls.js`

**Retorna:** `object`

**Estructura:**
```javascript
{
  // Marcadores estáticos
  markers: {},
  mSet: (id, pos, icon, popup) => void,
  mDel: (id) => void,
  
  // Polilíneas (rutas)
  polys: [],
  pSet: (id, path, color, dashed, weight) => void,
  pDel: (id) => void,
  
  // Marcadores móviles
  moviles: [],
  mvAdd: (id, path, icon, speed, onComplete) => void,
  mvDel: (id) => void,
  
  // Limpieza
  clearAll: () => void,
}
```

**Ejemplo de uso:**
```javascript
const { mSet, pSet, mvAdd, clearAll } = useMapControls();

// Añadir marcador estático
mSet("delegacion", [19.0414, -98.2063], iconC5, "Base C5");

// Añadir ruta
pSet("ruta1", rutaCompleta, "#dc2626", false, 5);

// Añadir marcador móvil
mvAdd("patrulla1", rutaPatrulla, iconoPatrulla, 1200, () => {
  console.log("Patrulla llegó al destino");
});

// Limpiar todo
clearAll();
```

---

## 🧩 Componente: `MarkerMovil`

Marcador que se anima siguiendo una ruta.

**Props:**

| Prop | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| `path` | `array` | Sí | Array de coordenadas `[[lat, lng], ...]` |
| `icon` | `L.Icon` | Sí | Icono de Leaflet |
| `speed` | `number` | Sí | Milisegundos por punto |
| `onComplete` | `function` | No | Callback al finalizar ruta |

**Ejemplo:**
```javascript
<MarkerMovil
  path={[[19.0358, -98.2014], [19.0360, -98.2012], ...]}
  icon={createPatrullaIcon(true)}
  speed={1200}
  onComplete={() => console.log("Llegó")}
/>
```

**Comportamiento:**
1. Inicia en `path[0]`
2. Cada `speed` ms, avanza al siguiente punto
3. Al llegar a `path[path.length - 1]`, ejecuta `onComplete()`

---

## 🧩 Componente: `FlyTo`

Anima el mapa hacia una ubicación específica.

**Props:**

| Prop | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| `target` | `array` | Sí | `[lat, lng, zoom]` |

**Ejemplo:**
```javascript
const [flyTarget, setFlyTarget] = useState(null);

// Volar a un punto
setFlyTarget([19.0395, -98.2005, 16]);

// Renderizar
<FlyTo target={flyTarget} />
```

---

## 🧩 Componente: `LogPanel`

Panel de registro de operaciones.

**Props:**

| Prop | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| `msgs` | `array` | Sí | Array de objetos `{x, c, t}` |

**Estructura de mensajes:**
```javascript
{
  x: "Mensaje de texto",     // string
  c: "#a5f3fc",              // color (hex)
  t: "13:45:23"              // timestamp
}
```

**Ejemplo:**
```javascript
const [msgs, setMsgs] = useState([]);

// Añadir mensaje
setMsgs(prev => [...prev, {
  x: "🚔 Patrulla despachada",
  c: "#dc2626",
  t: "14:30:05"
}]);

// Renderizar
<LogPanel msgs={msgs} />
```

---

## 🔧 Utilidades Generales

### Timestamp Helper

Función para generar timestamps:
```javascript
const ts = () => {
  const n = new Date();
  return `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}:${String(n.getSeconds()).padStart(2, "0")}`;
};

console.log(ts()); // "14:30:05"
```

### Timer Management

Gestión de timeouts con limpieza:
```javascript
const timers = useRef([]);

// Añadir timer
const after = (ms, fn) => {
  const id = setTimeout(fn, ms);
  timers.current.push(id);
};

// Limpiar todos los timers
const clearAllTimers = () => {
  timers.current.forEach(clearTimeout);
  timers.current = [];
};

// Uso
after(3000, () => console.log("Después de 3s"));
clearAllTimers(); // Cancela todos los timers pendientes
```

---

## 🎨 CSS Variables Recomendadas

```css
:root {
  /* Colores institucionales */
  --color-black-primary: #000000;
  --color-black-secondary: #0a0a0a;
  --color-black-tertiary: #1a1a1a;
  
  --color-red-primary: #dc2626;
  --color-red-secondary: #ef4444;
  --color-red-dark: #7f1d1d;
  --color-red-light: #fca5a5;
  
  --color-white: #ffffff;
  --color-gray-light: #999999;
  --color-gray-medium: #666666;
  --color-gray-dark: #374151;
  
  --color-green-success: #10b981;
  --color-blue-info: #3b82f6;
  --color-yellow-warning: #fbbf24;
  --color-orange-alert: #f97316;
  
  /* Tipografía */
  --font-main: 'Inter', system-ui, sans-serif;
  --font-mono: 'Courier New', monospace;
  
  /* Espaciado */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Bordes */
  --border-radius-none: 0;
  --border-radius-sm: 4px;
  
  /* Sombras */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.3);
  --shadow-md: 0 4px 8px rgba(0,0,0,0.4);
  --shadow-lg: 0 8px 16px rgba(0,0,0,0.6);
  --shadow-glow-red: 0 0 20px rgba(220, 38, 38, 0.6);
  
  /* Transiciones */
  --transition-fast: 0.15s;
  --transition-normal: 0.3s;
  --transition-slow: 0.5s;
}
```

---

## 📊 Performance Tips

### 1. Simplificar rutas largas
```javascript
// Antes (ruta con 500 puntos)
const rutaCompleta = await fetchRoute(start, end);

// Después (ruta simplificada ~100 puntos)
const rutaOptimizada = simplifyRoute(rutaCompleta, 0.0003);
```

### 2. Usar caché para rutas
```javascript
// Evita recalcular rutas cada vez
const cached = getRoutesFromCache();
if (cached) {
  setRoutes(cached);
} else {
  const rutas = await calculateAllRoutes(COORDINATES);
  saveRoutesToCache(rutas);
  setRoutes(rutas);
}
```

### 3. Limpiar timers al desmontar
```javascript
useEffect(() => {
  return () => {
    timers.current.forEach(clearTimeout);
  };
}, []);
```

### 4. Limitar mensajes en LogPanel
```javascript
// Mantener solo últimos 15 mensajes
setMsgs(prev => [...prev.slice(-14), newMsg]);
```

---

## 🐛 Debugging

### Console logs útiles

```javascript
// Ver estado de rutas
console.log('Rutas cargadas:', routes);
console.log('Puntos en ruta patrulla:', routes?.patrulla?.length);

// Ver marcadores activos
console.log('Marcadores:', Object.keys(markers));
console.log('Marcadores móviles:', moviles.length);

// Ver timers pendientes
console.log('Timers activos:', timers.current.length);
```

### Herramientas de desarrollo

```javascript
// Exponer funciones globalmente para debugging
window.debugC5 = {
  clearCache: () => localStorage.removeItem('c5_routes_cache'),
  getRoutes: () => getRoutesFromCache(),
  setZoom: (z) => map.setZoom(z),
  flyTo: (lat, lng) => map.flyTo([lat, lng], 16),
};

// Uso en consola:
// debugC5.clearCache()
// debugC5.flyTo(19.0395, -98.2005)
```

---

**Última actualización:** Marzo 2026  
**Versión API:** 1.0.0
