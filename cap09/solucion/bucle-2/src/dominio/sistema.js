import { ErrorReserva } from "./errores.js";
import { crearAlmacenMemoria } from "./almacen.js";
import { leerFecha, leerHora } from "./tiempo.js";
import {
  APERTURA, CIERRE, DURACION_MAX, DURACION_MIN, MAX_ACTIVAS_DIA,
  NOMBRE_MAX, NOMBRE_MIN, TIPOS, TRAMO,
} from "./reglas.js";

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

  function reservar({ persona, recurso, fecha, inicio, fin }) {
    const quien = typeof persona === "string" ? persona.trim() : "";
    if (quien === "") {
      throw new ErrorReserva("persona no válida");
    }
    leerFecha(fecha);
    const desde = leerHora(inicio);
    const hasta = leerHora(fin);
    if (desde % TRAMO !== 0 || hasta % TRAMO !== 0) {
      throw new ErrorReserva("franja no válida");
    }
    if (desde < APERTURA || hasta > CIERRE) {
      throw new ErrorReserva("fuera de horario");
    }
    const duracion = hasta - desde;
    if (duracion < DURACION_MIN || duracion > DURACION_MAX) {
      throw new ErrorReserva("duración no permitida");
    }
    if (!almacen.recursos.some((r) => r.nombre === recurso)) {
      throw new ErrorReserva("recurso no existe");
    }
    const activas = almacen.reservas.filter((r) => r.estado === "activa");
    const delDia = activas.filter(
      (r) => r.persona === quien && r.fecha === fecha,
    );
    if (delDia.length >= MAX_ACTIVAS_DIA) {
      throw new ErrorReserva("máximo de reservas del día");
    }
    const solapa = activas.some(
      (r) => r.recurso === recurso && r.fecha === fecha
        && desde < leerHora(r.fin) && leerHora(r.inicio) < hasta,
    );
    if (solapa) {
      throw new ErrorReserva("franja ocupada");
    }
    almacen.contador += 1;
    const reserva = {
      id: `r-${almacen.contador}`,
      persona: quien,
      recurso,
      fecha,
      inicio,
      fin,
      estado: "activa",
    };
    almacen.reservas.push(reserva);
    almacen.guardar();
    return { ...reserva };
  }

  return { altaRecurso, reservar };
}
