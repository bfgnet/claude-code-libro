import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  crearReserva,
  cancelarReserva,
  listarReservas,
  vaciarReservas,
} from "../src/reservas.js";

const hora = (h) => `2026-12-01T${h}:00:00+01:00`;
const reserva = (desde, hasta) => ({
  sala: "A1",
  inicio: hora(desde),
  fin: hora(hasta),
});

beforeEach(() => vaciarReservas());

test("crea una reserva válida", () => {
  const r = crearReserva(reserva("09", "10"));
  assert.equal(r.id, 1);
  assert.equal(listarReservas("A1").length, 1);
});

test("rechaza un solape en la misma sala", () => {
  crearReserva(reserva("09", "11"));
  assert.throws(
    () => crearReserva(reserva("10", "12")),
    /ya está reservada/,
  );
});

test("permite reservas contiguas", () => {
  crearReserva(reserva("09", "10"));
  const r = crearReserva(reserva("10", "11"));
  assert.equal(r.id, 2);
});

test("cancela una reserva existente", () => {
  const r = crearReserva(reserva("09", "10"));
  cancelarReserva(r.id);
  assert.equal(listarReservas().length, 0);
});
