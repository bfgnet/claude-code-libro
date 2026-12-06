import { validarReserva } from "./validacion.js";
import { haySolape } from "./disponibilidad.js";

// TODO: guardar las reservas en una base de datos.
const reservas = [];
let siguienteId = 1;

export function crearReserva(datos) {
  const nueva = validarReserva(datos);
  const choque = reservas.find(
    (r) => r.sala === nueva.sala && haySolape(r, nueva),
  );
  if (choque) {
    throw new Error(
      `La sala ya está reservada (reserva ${choque.id})`,
    );
  }
  const reserva = { id: siguienteId++, ...nueva };
  reservas.push(reserva);
  return reserva;
}

export function cancelarReserva(id) {
  const pos = reservas.findIndex((r) => r.id === id);
  if (pos === -1) {
    throw new Error(`No existe la reserva ${id}`);
  }
  return reservas.splice(pos, 1)[0];
}

export function listarReservas(sala) {
  return reservas.filter((r) => !sala || r.sala === sala);
}

export function vaciarReservas() {
  reservas.length = 0;
  siguienteId = 1;
}
