export function saludo(nombre) {
  if (!nombre) {
    throw new Error("El nombre es obligatorio");
  }
  return `Hola, ${nombre}`;
}
