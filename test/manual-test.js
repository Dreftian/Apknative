'use strict';
/**
 * Pruebas del mapa del manual integrado (0.6.4)
 *
 * Se protegen dos cosas:
 *  1) cada anclaje de capítulo existe realmente en src/ui/manual.html, que se distribuye con la app;
 *  2) las tres vías de entrada (detección automática, error de instalación y clic del usuario)
 *     acaban en el mismo capítulo correcto.
 */
const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    failed++;
    console.error(`  ✗ ${name}\n    ${e.message}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'falló la comprobación');
}

const ROOT = path.join(__dirname, '..');
const manual = require(path.join(ROOT, 'src/core/manual'));
const html = fs.readFileSync(path.join(ROOT, 'src/ui/manual.html'), 'utf8');

console.log('\n[Manual integrado · anclajes]');
test('el anclaje de cada tema existe en el HTML distribuido', () => {
  for (const topic of Object.values(manual.TOPICS)) {
    assert(html.includes(`id="${topic.anchor}"`), `el anclaje ${topic.anchor} del tema ${topic.id} no existe en el manual`);
  }
});

test('el manual indica la versión 1.0.0 y tiene el capítulo de sonido', () => {
  assert(html.includes('v1.0.0'), 'el manual debe indicar v1.0.0');
  assert(html.includes('sin sonido'), 'el manual debe tener el capítulo de solución de problemas de sonido');
  assert(html.includes('Manual integrado y tutoriales automáticos'), 'el manual debe explicar los tutoriales automáticos');
});

test('el manual tiene el capítulo 6.8 de DLL de la versión de Store y corrige el diagnóstico simplista', () => {
  assert(html.includes('La versión de Microsoft Store no inicia'), 'el manual debe tener el capítulo 6.8');
  assert(/no significa.*VC\+\+|no significa.*antivirus/.test(html.replace(/<[^>]+>/g, '')),
    '6.8 debe aclarar que 0xC0000135 no implica necesariamente falta de VC++');
});

console.log('\n[Manual integrado · problema detectado → capítulo]');
test('el problema de aceleración por hardware se dirige a 6.1', () => {
  const t = manual.topicForIssue({ code: 'accel.softwareEmulation', title: 'No hay aceleración por hardware' });
  assert(t.id === 'accel', `debería ir a accel, va a ${t.id}`);
});

test('adb no autorizado se dirige a 6.4', () => {
  const t = manual.topicForIssue({ code: 'device.unauthorized', title: 'Dispositivo Android sin autorización de depuración' });
  assert(t.id === 'adb', `debería ir a adb, va a ${t.id}`);
});

test('el interruptor de sonido y el servicio detenido se dirigen a 6.7', () => {
  assert(manual.topicForIssue({ code: 'audio.disabled' }).id === 'sound', 'el interruptor de sonido debería ir a 6.7');
  assert(manual.topicForIssue({ code: 'audio.windowsServiceStopped' }).id === 'sound', 'el servicio de audio debería ir a 6.7');
});

test('el micrófono se dirige a 6.9 y no se confunde con el sonido', () => {
  assert(manual.topicForIssue({ code: 'audio.microphoneDisabled' }).id === 'mic', 'el micrófono debería ir a 6.9');
  const micTopic = manual.resolve({ issue: 'audio.microphoneDisabled' });
  assert(micTopic.anchor.includes('6-9'), `el anclaje debería apuntar a 6.9, apunta a ${micTopic.anchor}`);
});

test('los problemas de diagnóstico DLL / VC++ se dirigen a 6.8', () => {
  assert(manual.topicForIssue({ code: 'DLL', title: 'Error al cargar una DLL de la que depende el entorno' }).id === 'dll', 'la categoría DLL debería ir a 6.8');
  assert(manual.topicForIssue({ code: 'vcRedist', title: 'Falta la biblioteca VC++' }).id === 'dll', 'la comprobación de VC++ debería ir a 6.8');
  const t = manual.topicForIssue({ code: 'runtime.bootFailed', title: 'Fallo de inicio', detail: '0xC0000135 emulator exit' });
  assert(t.id === 'dll', `un fallo de inicio con 0xC0000135 debería ir a 6.8, va a ${t.id}`);
});

test('un fallo de inicio con registro ARM se dirige primero a 6.3', () => {
  const t = manual.topicForIssue({
    code: 'runtime.bootFailed',
    title: 'El entorno de Android falló al iniciar la última vez',
    detail: 'DoBadTrampoline libndk_translation',
  });
  assert(t.id === 'arm', `debería ir a arm, va a ${t.id}`);
});

test('una salida por antiemulación / comprobación de seguridad también se dirige a 6.3', () => {
  for (const detail of ['emulator detected', 'SafetyNet attest failed', '反调试 hook detected']) {
    const t = manual.topicForIssue({ code: 'runtime.bootFailed', title: 'La app se cierra al iniciar', detail });
    assert(t.id === 'arm', `${detail} debería ir a arm, va a ${t.id}`);
  }
  assert(manual.topicForError('play integrity failed 主动退出').id === 'arm', 'el error original también debería ir a arm');
});

test('un fallo de inicio normal se dirige a 6.5', () => {
  const t = manual.topicForIssue({ code: 'runtime.bootFailed', title: 'Fallo de inicio', detail: 'cannot lock AVD' });
  assert(t.id === 'startup', `debería ir a startup, va a ${t.id}`);
});

test('el tiempo de espera de arranque no se confunde con la falta de aceleración', () => {
  const msg = '运行时多次尝试仍未能启动（运行时未能完成开机）。\n'
    + '已自动按多种参数组合重试。\n\n已尝试：swangle / 硬件加速 → UNKNOWN；'
    + '关闭加速的软件模拟（慢，但兼容性最好） → UNKNOWN';
  const t = manual.topicForError(msg);
  assert(t.id === 'startup', `la lista de intentos no debe desviar a 6.1, va a ${t.id}`);
});

console.log('\n[Manual integrado · error de instalación → capítulo]');
test('NO_MATCHING_ABIS se dirige al capítulo ARM', () => {
  assert(manual.topicForError('INSTALL_FAILED_NO_MATCHING_ABIS').id === 'arm', 'debería ir al capítulo ARM');
});

test('otros INSTALL_FAILED se dirigen al capítulo de instalación', () => {
  assert(manual.topicForError('INSTALL_FAILED_INSUFFICIENT_STORAGE').id === 'install', 'debería ir al capítulo de instalación');
});

test('los errores originales de adb y sonido se dirigen por separado', () => {
  assert(manual.topicForError('ADB_UNAUTHORIZED').id === 'adb', 'el error de adb debería ir a 6.4');
  assert(manual.topicForError('audio disabled -no-audio').id === 'sound', 'el error de sonido debería ir a 6.7');
});

test('el error original 0xC0000135 se dirige a 6.8 y no al capítulo de instalación', () => {
  assert(manual.topicForError('emulator exit 3221225781').id === 'dll', 'el código de salida decimal debería ir a 6.8');
  assert(manual.topicForError('0xC0000135 STATUS_DLL_NOT_FOUND').id === 'dll', 'el código de salida hexadecimal debería ir a 6.8');
});

console.log('\n[Manual integrado · punto de entrada único]');
test('resolve acepta las formas cadena / issue / topic', () => {
  assert(manual.resolve('INSTALL_FAILED_NO_MATCHING_ABIS').id === 'arm', 'debería reconocer una cadena');
  assert(manual.resolve({ issue: 'audio.disabled' }).id === 'sound', 'debería reconocer un code de issue');
  assert(manual.resolve({ topic: 'overview', reason: 'toolbar' }).anchor, 'debería reconocer un topic');
});

test('una entrada desconocida vuelve al índice sin lanzar excepciones', () => {
  const r = manual.resolve({});
  assert(r.id === 'overview' && r.anchor, 'debería volver al índice');
});

console.log('\n[Manual integrado · conexión]');
test('el proceso principal registra manual:open y el preload expone openManual', () => {
  const main = fs.readFileSync(path.join(ROOT, 'src', 'main.js'), 'utf8');
  const preload = fs.readFileSync(path.join(ROOT, 'src', 'preload.js'), 'utf8');
  assert(/ipcMain\.handle\('manual:open'/.test(main), 'el proceso principal no registra manual:open');
  assert(/openManual:\s*\(payload\)/.test(preload), 'el preload no expone openManual');
  assert(/new BrowserWindow\([\s\S]*manual\.html/.test(main), 'el proceso principal no crea la ventana del manual');
});

test('la barra de título y la página Acerca de tienen entrada al manual', () => {
  const html = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'index.html'), 'utf8');
  const js = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'app.js'), 'utf8');
  assert(/id="btnManual"/.test(html), 'falta el botón del manual en la barra de título');
  assert(/id="btnOpenManual"/.test(html), 'falta el botón del manual en la página Acerca de');
  assert(/\$\('btnManual'\)\?\.addEventListener/.test(js), 'el botón de la barra de título no está vinculado');
  assert(/\$\('btnOpenManual'\)\?\.addEventListener/.test(js), 'el botón de la página Acerca de no está vinculado');
});

test('un fallo de instalación o de reparación abre automáticamente el tutorial correspondiente', () => {
  const js = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'app.js'), 'utf8');
  assert(/openManualForError\(raw, 'install-failed'\)/.test(js), 'un fallo de instalación no abre el tutorial');
  assert(/function failFix\([\s\S]*openManualForIssue\(issue, 'fix-failed'\)/.test(js), 'un fallo de reparación no abre el tutorial');
  assert(/case 'audioService'/.test(js) && /case 'audio':/.test(js), 'la acción de reparación de sonido no está conectada');
  assert(/case 'microphone':/.test(js), 'la acción de reparación del micrófono no está conectada');
});

test('los elementos de diagnóstico tienen botón de tutorial', () => {
  const js = fs.readFileSync(path.join(ROOT, 'src', 'ui', 'app.js'), 'utf8');
  assert(/class="dbg-help"/.test(js), 'a los elementos de detección automática les falta el botón de tutorial');
  assert(/class="ec-help"/.test(js), 'a los elementos de autocomprobación les falta el botón de tutorial');
});

test('0xC0000135 ya no se atribuye siempre a antivirus o falta de VC++', () => {
  const doctor = fs.readFileSync(path.join(ROOT, 'src', 'core', 'doctor.js'), 'utf8');
  const emu = fs.readFileSync(path.join(ROOT, 'src', 'core', 'emulator.js'), 'utf8');
  assert(!/title: '运行时组件被杀毒软件删除或缺少 VC\+\+ 运行库'/.test(doctor), 'doctor sigue atribuyéndolo de forma estática a antivirus/VC++');
  assert(!/缺少 DLL（VC\+\+ 运行库 \/ 运行时组件被杀毒删除）/.test(emu), 'la descripción del código de salida de emulator sigue siendo simplista');
  assert(/原因待查/.test(emu) && /具体原因待定位/.test(doctor), 'debería indicar que la causa está por determinar');
});

console.log(`\nPruebas del manual integrado: ${passed} correctas, ${failed} fallidas\n`);
process.exitCode = failed ? 1 : 0;
