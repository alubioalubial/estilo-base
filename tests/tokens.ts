import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Fichas de `tokens.css` (nombre → valor), sin comentarios. */
export function readTokens(file = fileURLToPath(new URL('../tokens.css', import.meta.url))): Map<string, string> {
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const tokens = new Map<string, string>();
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) tokens.set(m[1]!, m[2]!.trim());
  return tokens;
}

/** Valor final de una ficha, siguiendo los `var(--x)`. */
export function resolve(tokens: Map<string, string>, name: string, seen = new Set<string>()): string {
  if (seen.has(name)) throw new Error(`Ficha circular: ${name}`);
  seen.add(name);
  const value = tokens.get(name);
  if (value === undefined) throw new Error(`Ficha no definida: ${name}`);
  return value.replace(/var\((--[\w-]+)\)/g, (_, ref: string) => resolve(tokens, ref, seen));
}
