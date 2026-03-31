/**
 * feature(flag): API única para Node y Bun (runtime).
 *
 * NOTA:
 * - NO usamos `bun:bundle` aquí porque `bun:bundle.feature()` está diseñada
 *   para tiempo de bundle (compile-time) y no para ejecución directa con `bun run`.
 *   En runtime usamos env/flags para que funcione igual en ambos runtimes.
 */

function truthy(v: string | undefined) {
  if (!v) return false;
  return ["1", "true", "yes", "on"].includes(v.toLowerCase());
}

export function feature(flag: string): boolean {
  const clean = flag.replace(/[^A-Za-z0-9_]/g, "_");

  // 1) FEATURE_<FLAG>=1
  const envKey = `FEATURE_${clean}`;
  if (truthy(process.env[envKey])) return true;

  // 2) FEATURES=FLAG1,FLAG2
  const list = (process.env.FEATURES || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  return list.includes(flag);
}
