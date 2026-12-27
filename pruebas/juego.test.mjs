// Pruebas sin dependencias: node --test pruebas/juego.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const codigo = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// El banco de palabras va antes de la primera línea que toca la página.
const banco = vm.runInNewContext(`${codigo.split('const $=')[0]};({ RAW, TOPICS, BANK })`);
const lineas = Object.entries(banco.RAW).flatMap(([tema, t]) => t.split('\n').map((l) => ({ tema, l })));

test('el código de la página se puede leer', () => {
  new vm.Script(codigo);
});

test('cada palabra trae pista, traducción y nivel', () => {
  for (const { tema, l } of lineas) {
    const partes = l.split(';');
    assert.equal(partes.length, 4, `${tema}: ${l}`);
    assert.ok(partes.every((p) => p.trim()), `${tema}: ${l}`);
    assert.match(partes[3], /^[23]$/, `${tema}: ${l}`);
    assert.match(partes[0], /^[a-z|' -]+$/, `${tema}: ${l}`);
  }
});

test('cada tema tiene nombre y peso', () => {
  for (const tema of Object.keys(banco.RAW)) assert.ok(banco.TOPICS[tema]?.[0] && banco.TOPICS[tema][1] > 0, tema);
});

test('ninguna palabra está repetida: la segunda no saldría nunca', () => {
  const vistas = new Set();
  const repetidas = [];
  for (const { l } of lineas) {
    const w = l.split(';')[0].split('|')[0];
    if (vistas.has(w)) repetidas.push(w);
    vistas.add(w);
  }
  assert.deepEqual(repetidas, []);
});

test('la pista no dice la respuesta', () => {
  const dichas = [...banco.BANK.values()].filter((q) => new RegExp(`\\b${q.w}\\b`, 'i').test(q.clue)).map((q) => q.w);
  assert.deepEqual(dichas, []);
});

test('todo lo que el código busca existe en la página', () => {
  for (const [, id] of codigo.matchAll(/\$\("([\w-]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), id);
});
