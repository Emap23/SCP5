// Rutas reales sobre calles de Puebla para las animaciones
// Las rutas ahora siguen las vialidades exactas (estilo Uber)

// Ruta de patrulla hacia ciudadano (Alarma Vecinal)
// Desde policia1 hasta ciudadano siguiendo Av. Reforma y calles del centro
export const ROUTE_PATRULLA = [
  // Punto inicial: Patrulla en 2 Norte
  [19.04520, -98.20110],
  // Avanza por 2 Norte hacia el oeste
  [19.04525, -98.20135],
  [19.04530, -98.20160],
  [19.04535, -98.20185],
  // Gira en esquina hacia 5 de Mayo
  [19.04538, -98.20210],
  // Sigue por 5 de Mayo
  [19.04545, -98.20235],
  [19.04555, -98.20260],
  [19.04565, -98.20285],
  // Intersección - avanza hacia el norte
  [19.04580, -98.20310],
  [19.04595, -98.20335],
  // Gira en esquina hacia Av. Juárez
  [19.04610, -98.20360],
  [19.04625, -98.20385],
  // Avanza por Av. Juárez
  [19.04640, -98.20410],
  [19.04655, -98.20430],
  [19.04670, -98.20445],
  [19.04685, -98.20460],
  // Aproximándose al ciudadano
  [19.04700, -98.20470],
  [19.04720, -98.20475],
  [19.04740, -98.20480],
  [19.04760, -98.20485],
  // Punto final: Ciudadano
  [19.04780, -98.20490],
];

// Ruta de drone hacia ciudadano (puede ir en línea más directa pero respetando altitud)
// Desde drone hasta ciudadano - vuelo suave
export const ROUTE_DRONE = [
  // Punto inicial: Base del drone
  [19.04610, -98.20280],
  [19.04625, -98.20310],
  [19.04640, -98.20340],
  [19.04655, -98.20370],
  [19.04670, -98.20395],
  [19.04685, -98.20415],
  [19.04700, -98.20435],
  [19.04715, -98.20450],
  [19.04730, -98.20465],
  [19.04745, -98.20475],
  [19.04760, -98.20483],
  // Punto final: Sobre el ciudadano
  [19.04780, -98.20490],
];

// Ruta de vehículo robado - escapando por calles
// Desde sur hacia norte por Blvd. 5 de Mayo y vialidades principales
export const ROUTE_VEHICULO = [
  // Punto inicial: Sur de la ciudad
  [19.03620, -98.20950],
  // Avanza rápido por Blvd. 5 de Mayo hacia el norte
  [19.03660, -98.20880],
  [19.03700, -98.20810],
  [19.03740, -98.20740],
  [19.03780, -98.20670],
  [19.03820, -98.20600],
  // Gira hacia la derecha en intersección
  [19.03860, -98.20530],
  [19.03900, -98.20460],
  [19.03940, -98.20390],
  // Continúa por Av. Reforma hacia el norte
  [19.03980, -98.20320],
  [19.04020, -98.20250],
  [19.04060, -98.20180],
  [19.04100, -98.20110],
  // Gira en intersección principal
  [19.04140, -98.20040],
  [19.04180, -98.19970],
  [19.04220, -98.19900],
  // Acelera hacia zona de retén
  [19.04270, -98.19850],
  [19.04320, -98.19810],
  [19.04380, -98.19780],
  [19.04450, -98.19760],
  [19.04530, -98.19745],
  [19.04620, -98.19735],
  [19.04720, -98.19728],
  [19.04820, -98.19725],
  [19.04900, -98.19723],
  // Punto final: Zona del retén
  [19.04950, -98.19720],
];

// Ruta de patrulla interceptando vehículo robado
// Desde policia2 hasta retén por ruta rápida
export const ROUTE_INTERCEPTA = [
  // Punto inicial: Patrulla 2 en el oeste
  [19.04180, -98.20650],
  // Avanza por 4 Poniente hacia el norte
  [19.04210, -98.20600],
  [19.04240, -98.20550],
  [19.04270, -98.20500],
  // Gira hacia 2 Norte
  [19.04300, -98.20450],
  [19.04330, -98.20400],
  [19.04360, -98.20350],
  // Continúa hacia el este por 2 Norte
  [19.04390, -98.20290],
  [19.04415, -98.20220],
  [19.04440, -98.20150],
  // Gira hacia Reforma
  [19.04470, -98.20080],
  [19.04505, -98.20010],
  [19.04545, -98.19940],
  // Acelera hacia el retén
  [19.04590, -98.19880],
  [19.04640, -98.19830],
  [19.04700, -98.19790],
  [19.04760, -98.19760],
  [19.04820, -98.19740],
  [19.04880, -98.19728],
  [19.04920, -98.19722],
  // Punto final: Retén
  [19.04950, -98.19720],
];
