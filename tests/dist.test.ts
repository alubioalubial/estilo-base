import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('..', import.meta.url));

// `dist/` se publica tal cual: Node (pruebas, SSR) tiene que poder cargarlo sin empaquetador,
// así que sus importaciones relativas llevan la extensión `.js`.
describe('dist', () => {
  it.each(['./dist/index.js', './dist/contrast.js'])('%s se carga en Node sin empaquetador', (entry) => {
    const run = spawnSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(entry)})`], {
      cwd: root,
      encoding: 'utf8',
    });
    expect(run.stderr).toBe('');
    expect(run.status).toBe(0);
  });
});
