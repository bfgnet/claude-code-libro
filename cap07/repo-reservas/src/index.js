import { crearReserva, listarReservas } from "./reservas.js";

const r1 = crearReserva({
  sala: "A1",
  inicio: "2026-12-01T09:00:00+01:00",
  fin: "2026-12-01T10:00:00+01:00",
});
console.log("Creada:", r1.id, r1.sala);

try {
  crearReserva({
    sala: "A1",
    inicio: "2026-12-01T09:30:00+01:00",
    fin: "2026-12-01T10:30:00+01:00",
  });
} catch (e) {
  console.log("Rechazada:", e.message);
}

console.log("Reservas en A1:", listarReservas("A1").length);
