/**
 * Utilidad de plantillas para mensajes dinámicos.
 *
 * fill("Hola {nombre}", { nombre: "Juan" })  →  "Hola Juan"
 *
 * Las claves no encontradas se dejan como "{clave}" en el resultado.
 *
 * @param {string} template  Texto con marcadores {clave}
 * @param {Object} data      Mapa clave → valor
 * @returns {string}
 */
export function fill(template, data) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    data[key] !== undefined ? String(data[key]) : `{${key}}`
  );
}
