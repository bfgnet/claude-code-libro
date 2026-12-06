// Crea archivos con secretos FALSOS para practicar.
// No sobrescribe nada que ya exista.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const env = [
  "DB_HOST=localhost",
  "DB_USER=usuario_de_ejemplo",
  "DB_PASSWORD=contrasena-falsa-no-es-real",
  "API_KEY=FAKE-0000-0000-no-es-una-clave-real",
  "",
].join("\n");

const clave = [
  "-----CLAVE PRIVADA FALSA DE EJEMPLO-----",
  "Este archivo no contiene ninguna clave real.",
  "",
].join("\n");

if (!existsSync(".env")) {
  writeFileSync(".env", env);
  console.log("Creado .env (valores falsos)");
}
if (!existsSync("secrets")) {
  mkdirSync("secrets");
  writeFileSync("secrets/clave-falsa.txt", clave);
  console.log("Creado secrets/clave-falsa.txt (falso)");
}
console.log("Listo. Todos los secretos son falsos.");
