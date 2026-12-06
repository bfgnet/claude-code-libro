// Reglas de una reserva válida.
export const MAX_HORAS = 3;

export function validarReserva({ sala, inicio, fin }) {
  if (!sala) {
    throw new Error("La sala es obligatoria");
  }
  const desde = new Date(inicio);
  const hasta = new Date(fin);
  if (Number.isNaN(desde.getTime())
      || Number.isNaN(hasta.getTime())) {
    throw new Error("Las fechas no son válidas");
  }
  if (hasta <= desde) {
    throw new Error("El fin debe ser posterior al inicio");
  }
  const horas = (hasta - desde) / 3_600_000;
  if (horas > MAX_HORAS) {
    throw new Error(`Máximo ${MAX_HORAS} horas por reserva`);
  }
  return { sala, inicio: desde, fin: hasta };
}
