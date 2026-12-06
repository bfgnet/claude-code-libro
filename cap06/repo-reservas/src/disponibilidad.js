// Dos intervalos se solapan si cada uno empieza antes de que
// termine el otro. Tocarse en un extremo no cuenta como solape.
export function haySolape(a, b) {
  return a.inicio < b.fin && b.inicio < a.fin;
}
