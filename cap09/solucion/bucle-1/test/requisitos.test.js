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

test.todo("RF-02 Reservar");
test.todo("RF-03 Sin solapes");
test.todo("RF-04 Cancelar");
test.todo("RF-05 Consultar el día");
