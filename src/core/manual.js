'use strict';
/**
 * Mapa «fallo → capítulo del manual» (funciones puras, sin electron ni fs)
 *
 * 0.6.2: el manual se distribuye con la aplicación (src/ui/manual.html). Al abrirlo,
 * el proceso principal solo acepta los anclajes definidos aquí, de modo que la capa
 * de renderizado no pueda pasar una ruta file:// arbitraria.
 *
 * Un mismo fallo puede llegar por varias vías: el código de un problema detectado
 * automáticamente, el error original de una instalación o el botón «Tutorial» que
 * pulsa el usuario. Las tres pasan por resolve() y acaban en la misma sección.
 */

/** Los id de capítulo corresponden uno a uno con los anclajes de src/ui/manual.html (generado por docs/build-manual-html.py) */
const TOPICS = Object.freeze({
  overview: { id: 'overview', anchor: 'indice', title: 'Manual de uso · Índice' },
  accel: { id: 'accel', anchor: '6-1-aviso-de-aceleracion-por-hardware-no-habilitada-el-inicio-es-muy-lento', title: 'Aceleración por hardware no habilitada / el inicio es muy lento' },
  install: { id: 'install', anchor: '6-2-error-de-instalacion-install_failed_', title: 'Error de instalación (INSTALL_FAILED_*)' },
  arm: { id: 'arm', anchor: '6-3-la-imagen-del-sistema-no-tiene-la-capa-de-traduccion-arm-las-apps-arm-no-se-instalan-o-se-cierran', title: 'Capa de traducción ARM / las apps ARM no se instalan' },
  adb: { id: 'adb', anchor: '6-4-adb-no-autorizado-permitir-depuracion-usb', title: 'adb no autorizado (permitir depuración USB)' },
  startup: { id: 'startup', anchor: '6-5-el-icono-no-hace-nada-el-inicio-se-queda-girando-aparece-una-ventana-con-boton-de-rotacion', title: 'No abre / ventana con botón de rotación' },
  other: { id: 'other', anchor: '6-6-tabla-rapida-de-otros-problemas-de-inicio', title: 'Tabla rápida de otros problemas de inicio' },
  sound: { id: 'sound', anchor: '6-7-la-aplicacion-se-queda-sin-sonido-el-volumen-es-muy-bajo', title: 'La app no tiene sonido / volumen muy bajo' },
  dll: { id: 'dll', anchor: '6-8-la-version-de-microsoft-store-no-inicia-0xc0000135-error-al-cargar-dll', title: 'La versión de Store no inicia / 0xC0000135 (error al cargar DLL)' },
  mic: { id: 'mic', anchor: '6-9-la-aplicacion-no-puede-usar-el-microfono-no-se-puede-llamar-ni-grabar', title: 'La app no puede usar el micrófono / no se puede llamar ni grabar' },
  gpu: { id: 'gpu', anchor: '6-10-renderizado-con-gpu-dedicada-o-integrada-preferencia-de-graficos', title: 'GPU dedicada o integrada (preferencia de gráficos)' },
  diagnose: { id: 'diagnose', anchor: '5-4-manual-integrado-y-tutoriales-automaticos', title: 'Manual integrado y tutoriales automáticos' },
  settings: { id: 'settings', anchor: '3-6-navegacion-por-la-configuracion', title: 'Navegación por la configuración' },
  storage: { id: 'storage', anchor: '8-datos-y-directorios', title: 'Datos y directorios' },
  network: { id: 'network', anchor: '5-2-deteccion-automatica-depuracion-automatica', title: 'Detección automática y reparación de red' },
});

// Las salidas por antiemulación / comprobaciones de seguridad también van a 6.3:
// al final de ese capítulo se explica que este tipo de apps está limitado.
const ARM_RE = /NO_MATCHING_ABIS|DoBadTrampoline|libndk_translation|UnsatisfiedLinkError|arm64-v8a|armeabi-v7a|ARM 翻译层|ARM 转译层|capa de traducción ARM|traducción ARM|反模拟|反仿真|反调试|anti[-_ ]?emulat|emulator.?detect|safetynet|play.?integrity/i;
const ADB_RE = /ADB_UNAUTHORIZED|unauthorized|允许 USB 调试|depuración USB|autorización de depuración/i;
const SOUND_RE = /audio|AUDIO|sound|声音|音量|静音|sonido|volumen|silenci|Audiosrv/i;
// 0xC0000135 / error al cargar DLL: también hay que reconocer el decimal 3221225781,
// que aparece en el diagnóstico con las dos formas
const DLL_RE = /0x0?c0000135|3221225781|STATUS_DLL_NOT_FOUND|DLL 加载失败|error al cargar dll|dependencia dll|missing DLL|MSVCP140|VCRUNTIME|FaultingModuleName/i;

/** Código de problema detectado automáticamente → id de capítulo */
const ISSUE_MAP = Object.freeze({
  'accel.softwareEmulation': 'accel',
  'device.unauthorized': 'adb',
  'device.offline': 'adb',
  'device.missing': 'adb',
  'settings.orientationConflict': 'startup',
  'settings.detachedFullscreen': 'startup',
  'settings.snapshotOffLowDisk': 'storage',
  'storage.sharedBroken': 'storage',
  'settings.audioDisabled': 'sound',
  'audio.disabled': 'sound',
  'audio.windowsServiceStopped': 'sound',
  'audio.microphoneDisabled': 'mic',
  'storage.diskCritical': 'storage',
  'storage.diskLow': 'storage',
  'storage.dataNeedsReset': 'storage',
  'storage.dataMismatch': 'storage',
  'network.guestDown': 'network',
  'network.sourcesDown': 'network',
  'runtime.staleLocks': 'startup',
  'runtime.orphanProcesses': 'startup',
  'runtime.staleSnapshot': 'startup',
  'runtime.stuckBoot': 'startup',
  // En el diagnóstico 0xC0000135 se clasifica con code='DLL'; la comprobación real de VC++ usa vcRedist
  DLL: 'dll',
  vcRedist: 'dll',
});

/** Respaldo: vuelve a decidir con las palabras clave del título o del detalle, para cubrir los code antiguos de doctor:selfCheck */
function topicByText(text) {
  const s = String(text || '');
  if (ARM_RE.test(s)) return 'arm';
  if (ADB_RE.test(s)) return 'adb';
  if (SOUND_RE.test(s)) return 'sound';
  if (DLL_RE.test(s)) return 'dll';
  if (/INSTALL_FAILED|INSTALL_PARSE|签名|安装包|APK 损坏|firma|paquete|APK dañado|APK corrupto/i.test(s)) return 'install';
  if (/硬件加速|虚拟机监控程序|WHPX|AEHD|hypervisor|accel|aceleración|hipervisor/i.test(s)) return 'accel';
  if (/attach failed|emu:0|旋转|嵌入|打不开|没反应|图标|rotación|incrustad|no abre|no responde|icono/i.test(s)) return 'startup';
  if (/磁盘|空间|disk|共享目录|数据分区|disco|espacio|carpeta compartida|partición de datos/i.test(s)) return 'storage';
  if (/网络|联网|DNS|下载源|red|conexión|fuente de descarga/i.test(s)) return 'network';
  return 'overview';
}

/** Problema detectado automáticamente → capítulo del manual */
function topicForIssue(issue) {
  if (!issue) return TOPICS.overview;
  const code = String(issue.code || '');
  let id = ISSUE_MAP[code];
  // Un fallo de inicio depende de la causa real: un cierre por la capa ARM tiene
  // su propio capítulo y no debe enviarse sin más a «no abre»
  if (!id || code === 'runtime.bootFailed' || code === 'logs.errors') {
    id = topicByText(`${issue.title || ''} ${issue.detail || ''}`);
    if (id === 'overview' && code === 'runtime.bootFailed') id = 'startup';
    if (id === 'overview' && code === 'logs.errors') id = 'other';
  }
  return TOPICS[id] || TOPICS.overview;
}

/** Error original de instalación o ejecución → capítulo del manual */
function topicForError(text) {
  const s = String(text || '');
  if (!s.trim()) return TOPICS.overview;
  if (ARM_RE.test(s)) return TOPICS.arm;
  if (ADB_RE.test(s)) return TOPICS.adb;
  if (SOUND_RE.test(s)) return TOPICS.sound;
  if (DLL_RE.test(s)) return TOPICS.dll;
  if (/INSTALL_|PARSE_FAILED|安装失败|签名|安装包|error de instalación|firma|paquete/i.test(s)) return TOPICS.install;
  // 启动失败的报错会把「已尝试」的参数列表一起带出来，里面常有「硬件加速」四个字。
  // 那是启动计划，不是故障原因；先在文字里认出「启动失败」，避免把纯超时误导到 6.1。
  if (/多次尝试仍未能启动|开机超时|no se pudo iniciar el runtime|failed to (start|boot) the runtime|boot (timed out|timeout)/i.test(s)) {
    return TOPICS.startup;
  }
  if (/attach failed|emu:0|device not found|旋转窗口|ventana de rotación|no se encontró el dispositivo/i.test(s)) return TOPICS.startup;
  return topicByText(s) === 'overview' ? TOPICS.install : TOPICS[topicByText(s)];
}

/**
 * Punto de entrada único: la capa de renderizado solo envía lo que tiene
 * (code / error / topic) y el proceso principal siempre devuelve un anclaje
 * de confianza.
 */
function resolve(payload) {
  const p = typeof payload === 'string' ? { error: payload } : (payload || {});
  let topic = TOPICS.overview;
  if (p.topic && TOPICS[p.topic]) topic = TOPICS[p.topic];
  else if (p.issue || p.code) {
    const issue = typeof p.issue === 'string'
      ? { code: p.issue, title: p.title, detail: p.detail }
      : (p.issue || { code: p.code, title: p.title, detail: p.detail });
    topic = topicForIssue(issue);
  } else if (p.error || p.message || p.text) topic = topicForError(p.error || p.message || p.text);
  return {
    id: topic.id,
    anchor: topic.anchor,
    title: topic.title,
    reason: String(p.reason || ''),
  };
}

module.exports = { TOPICS, ISSUE_MAP, topicForIssue, topicForError, topicByText, resolve };
