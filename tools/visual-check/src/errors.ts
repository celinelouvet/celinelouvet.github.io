// Numbers vary between runs (coordinates, ports, timings): compare errors without them.
const normalize = (error: string) => error.replace(/\d+(\.\d+)?/g, 'N');

export function newErrors(
  baseline: string[] | null,
  current: string[],
): string[] {
  if (!baseline) {
    return current;
  }
  const known = new Set(baseline.map(normalize));
  return current.filter((error) => !known.has(normalize(error)));
}
