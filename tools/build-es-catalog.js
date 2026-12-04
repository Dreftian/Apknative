'use strict';
/**
 * Genera src/locales/es.json (catálogo por ID) y src/i18n/es.json (texto origen → español)
 * a partir de:
 *   - src/locales/zh-CN.json  (texto origen de cada mNNNN)
 *   - el es.json anterior del fork (git HEAD)
 *   - las traducciones nuevas de %TEMP%\apknative-es-translations.json (si existe)
 *   - src/locales/en.json como último recurso
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
process.chdir(root);
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const zh = read('src/locales/zh-CN.json');
const en = read('src/locales/en.json');

const oldEs = JSON.parse(execFileSync('git', ['show', 'HEAD:src/i18n/es.json'], {
  cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
}));

const transPath = path.join(process.env.TEMP, 'apknative-es-translations.json');
let fresh = {};
if (fs.existsSync(transPath)) {
  try { fresh = read(transPath); } catch (e) { console.error('traducciones nuevas ilegibles:', e.message); }
}

const hasCJK = (s) => /[\u4e00-\u9fff]/.test(s);
const norm = (s) => String(s)
  .replace(/Apknative/gi, '#BRAND#')
  .replace(/ApkStart/gi, '#BRAND#')
  .replace(/apkstart/gi, '#brand#')
  .replace(/\uFF08/g, '(').replace(/\uFF09/g, ')')
  .replace(/\uFF0C/g, ',').replace(/\uFF1A/g, ':').replace(/\uFF1B/g, ';')
  .replace(/\s+/g, ' ')
  .trim();

const byNorm = new Map();
for (const [k, v] of Object.entries(oldEs)) byNorm.set(norm(k), v);

// Diferencias deliberadas con el catálogo upstream: este fork no publica en
// Gitee, así que la descripción de «Automático» no debe prometer ese origen.
const OVERRIDES = {
  m0606: '«Automático» consulta la última versión en GitHub y descarga 256 KB de cada dirección para medir la velocidad real; luego descarga desde la más rápida. Si una dirección no responde, las demás siguen funcionando.',
};

const out = {};
let fromExact = 0; let fromNorm = 0; let fromFresh = 0; let fromEn = 0;
const stillMissing = [];
for (const [key, source] of Object.entries(zh)) {
  if (!hasCJK(source)) { out[key] = source; continue; }
  if (Object.hasOwn(oldEs, source)) { out[key] = oldEs[source]; fromExact += 1; continue; }
  if (byNorm.has(norm(source))) { out[key] = byNorm.get(norm(source)); fromNorm += 1; continue; }
  if (fresh[key]) { out[key] = fresh[key]; fromFresh += 1; continue; }
  out[key] = en[key];
  fromEn += 1;
  stillMissing.push([key, source]);
}
for (const [key, value] of Object.entries(OVERRIDES)) {
  if (Object.hasOwn(out, key)) out[key] = value;
}

fs.writeFileSync('src/locales/es.json', JSON.stringify(out, null, 2) + '\n', 'utf8');

// Diccionario por texto origen para la ruta `t('中文…')` y el observador del DOM.
const dict = { ...oldEs };
for (const [key, source] of Object.entries(zh)) {
  if (hasCJK(source)) dict[source] = out[key];
}
const ordered = {};
for (const k of Object.keys(dict).sort()) ordered[k] = dict[k];
fs.writeFileSync('src/i18n/es.json', JSON.stringify(ordered, null, 2) + '\n', 'utf8');

console.log(JSON.stringify({
  catalogo: Object.keys(out).length,
  diccionario: Object.keys(ordered).length,
  fromExact, fromNorm, fromFresh, fromEn,
  pendientes: stillMissing.length,
}, null, 2));
fs.writeFileSync(path.join(process.env.TEMP, 'apknative-es-still-missing.json'), JSON.stringify(stillMissing, null, 2), 'utf8');
