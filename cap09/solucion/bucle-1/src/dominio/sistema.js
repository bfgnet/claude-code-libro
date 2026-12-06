import { ErrorReserva } from "./errores.js";
import { crearAlmacenMemoria } from "./almacen.js";
import { NOMBRE_MAX, NOMBRE_MIN, TIPOS } from "./reglas.js";

export function crearSistema({ almacen = crearAlmacenMemoria() } = {}) {
  function altaRecurso({ nombre, tipo }) {
    const limpio = typeof nombre === "string" ? nombre.trim() : "";
    if (limpio.length < NOMBRE_MIN || limpio.length > NOMBRE_MAX) {
      throw new ErrorReserva("nombre no válido");
    }
    if (!TIPOS.includes(tipo)) {
      throw new ErrorReserva("tipo no válido");
    }
    if (almacen.recursos.some((r) => r.nombre === limpio)) {
      throw new ErrorReserva("nombre de recurso repetido");
    }
    const recurso = { nombre: limpio, tipo };
    almacen.recursos.push(recurso);
    almacen.guardar();
    return { ...recurso };
  }

  return { altaRecurso };
}
