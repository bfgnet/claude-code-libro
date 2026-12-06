// Pruebas pendientes, generadas desde docs/requisitos.md.
// Cada test.todo se sustituye por una prueba real al construir
// ese requisito. El nombre sigue empezando por su identificador.
import test from "node:test";
import assert from "node:assert/strict";
import { crearSistema } from "../src/dominio/sistema.js";

test("RF-01 Ejemplo 1: «Sala A», tipo sala → recurso creado", () => {
  const sistema = crearSistema();
  const recurso = sistema.altaRecurso({ nombre: "Sala A", tipo: "sala" });
  assert.deepEqual(recurso, { nombre: "Sala A", tipo: "sala" });
});

test("RF-01 Ejemplo 2: «Sala A» otra vez → nombre repetido", () => {
  const sistema = crearSistema();
  sistema.altaRecurso({ nombre: "Sala A", tipo: "sala" });
  assert.throws(
    () => sistema.altaRecurso({ nombre: "Sala A", tipo: "equipo" }),
    { message: "nombre de recurso repetido" },
  );
});

test("RF-01 Ejemplo 3: «Ab» → nombre no válido", () => {
  const sistema = crearSistema();
  assert.throws(
    () => sistema.altaRecurso({ nombre: "Ab", tipo: "sala" }),
    { message: "nombre no válido" },
  );
});

test("RF-01 Ejemplo 4: tipo «mesa» → tipo no válido", () => {
  const sistema = crearSistema();
  assert.throws(
    () => sistema.altaRecurso({ nombre: "Mesa 1", tipo: "mesa" }),
    { message: "tipo no válido" },
  );
});


function sistemaConSalas() {
  const sistema = crearSistema();
  sistema.altaRecurso({ nombre: "Sala A", tipo: "sala" });
  sistema.altaRecurso({ nombre: "Sala B", tipo: "sala" });
  return sistema;
}

function pedir(sistema, extra = {}) {
  return sistema.reservar({
    persona: "Ana",
    recurso: "Sala A",
    fecha: "2026-03-02",
    inicio: "09:00",
    fin: "10:00",
    ...extra,
  });
}

test("RF-02 Ejemplo 1: Ana, Sala A, 09:00-10:30 → reserva creada", () => {
  const sistema = sistemaConSalas();
  const reserva = pedir(sistema, { fin: "10:30" });
  assert.equal(reserva.id, "r-1");
  assert.equal(reserva.estado, "activa");
  assert.equal(reserva.persona, "Ana");
});

test("RF-02 Ejemplo 2: 07:30-09:00 → fuera de horario", () => {
  const sistema = sistemaConSalas();
  assert.throws(
    () => pedir(sistema, { inicio: "07:30", fin: "09:00" }),
    { message: "fuera de horario" },
  );
});

test("RF-02 Ejemplo 3: 09:00-13:30 → duración no permitida", () => {
  const sistema = sistemaConSalas();
  assert.throws(
    () => pedir(sistema, { fin: "13:30" }),
    { message: "duración no permitida" },
  );
});

test("RF-02 Ejemplo 4: cuarta reserva del día → máximo", () => {
  const sistema = sistemaConSalas();
  pedir(sistema, { inicio: "09:00", fin: "09:30" });
  pedir(sistema, { inicio: "10:00", fin: "10:30" });
  pedir(sistema, { inicio: "11:00", fin: "11:30" });
  assert.throws(
    () => pedir(sistema, { inicio: "12:00", fin: "12:30" }),
    { message: "máximo de reservas del día" },
  );
});

test("RF-02 Ejemplo 5: 09:15-10:00 → franja no válida", () => {
  const sistema = sistemaConSalas();
  assert.throws(
    () => pedir(sistema, { inicio: "09:15" }),
    { message: "franja no válida" },
  );
});

test("RF-02 Ejemplo 6: fecha 2026-13-40 → fecha no válida", () => {
  const sistema = sistemaConSalas();
  assert.throws(
    () => pedir(sistema, { fecha: "2026-13-40" }),
    { message: "fecha no válida" },
  );
});

test("RF-02 Ejemplo 7: «Sala Z» → recurso no existe", () => {
  const sistema = sistemaConSalas();
  assert.throws(
    () => pedir(sistema, { recurso: "Sala Z" }),
    { message: "recurso no existe" },
  );
});

test("RF-03 Ejemplo 1: pedir 09:30-10:30 sobre 09:00-10:00", () => {
  const sistema = sistemaConSalas();
  pedir(sistema);
  assert.throws(
    () => pedir(sistema, { persona: "Luis", inicio: "09:30", fin: "10:30" }),
    { message: "franja ocupada" },
  );
});

test("RF-03 Ejemplo 2: pedir 10:00-11:00 sobre 09:00-10:00", () => {
  const sistema = sistemaConSalas();
  pedir(sistema);
  const reserva = pedir(sistema, { inicio: "10:00", fin: "11:00" });
  assert.equal(reserva.estado, "activa");
});

test("RF-03 Ejemplo 3: mismas horas en Sala B → reserva creada", () => {
  const sistema = sistemaConSalas();
  pedir(sistema);
  const otra = pedir(sistema, {
    persona: "Luis", recurso: "Sala B", inicio: "09:30", fin: "10:30",
  });
  assert.equal(otra.recurso, "Sala B");
});

test.todo("RF-03 Sin solapes");
test.todo("RF-04 Cancelar");
test.todo("RF-05 Consultar el día");
