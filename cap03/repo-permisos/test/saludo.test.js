import { test } from "node:test";
import assert from "node:assert/strict";
import { saludo } from "../src/saludo.js";

test("saluda por su nombre", () => {
  assert.equal(saludo("Ana"), "Hola, Ana");
});

test("exige un nombre", () => {
  assert.throws(() => saludo(""), /obligatorio/);
});
