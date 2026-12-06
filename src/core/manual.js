'use strict';
const { t, getCatalog } = require('./i18n');
/**
 * 内置手册的「故障 → 教程章节」映射（纯函数，不依赖 electron / fs）
 *
 * 0.6.2：手册随应用分发（src/ui/manual.html）。主进程打开手册时只接受
 * 这里给出的锚点，避免渲染层把任意 file:// 路径传进来。
 *
 * 同一个故障可能有多个入口：自动检测的问题 code、安装失败的原始报错、
 * 用户手点的「教程」按钮。三路都汇到 resolve()，保证落到同一节。
 */

/** 章节 id 与 src/ui/manual.html 的锚点一一对应（由 docs/build-manual-html.py 生成） */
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

/**
 * 中文手册（manual.zh-CN.html）与英文手册（manual.en.html）保留上游生成时的
 * 中文锚点；西班牙语手册按西班牙语标题生成锚点，所以按界面语言各取一套。
 */
const ZH_ANCHORS = Object.freeze({
  overview: 'apknative-产品使用手册与问题解决方案',
  accel: '6-1-提示-未启用硬件加速-开机很慢',
  install: '6-2-安装失败-install_failed_',
  arm: '6-3-系统镜像没有-arm-转译层-arm-应用装不上或闪退',
  adb: '6-4-adb-未授权-允许-usb-调试',
  startup: '6-5-双击图标没反应-一直转圈-出现带旋转按钮的窗口',
  other: '6-6-其它启动类问题速查表',
  sound: '6-7-应用没有声音-声音很小',
  dll: '6-8-商店版启动失败-0xc0000135-dll-加载失败',
  mic: '6-9-应用用不到麦克风-无法语音通话录音',
  gpu: '6-10-独显-核显渲染-显卡偏好',
  diagnose: '5-4-内置使用手册与自动教程',
  settings: '3-6-设置页导航',
  storage: '8-数据与目录说明',
  network: '5-2-自动检测-自动-debug',
});

/** 某个章节在指定界面语言手册里的锚点。 */
function anchorFor(id, locale) {
  const topic = TOPICS[id];
  if (!topic) return '';
  return String(locale || '').toLowerCase().startsWith('es') ? topic.anchor : (ZH_ANCHORS[id] || topic.anchor);
}

// 反模拟 / 安全校验导致的启动退出也归到 6.3：该章节末尾已说明这类应用属于限制。
const ARM_RE = /NO_MATCHING_ABIS|DoBadTrampoline|libndk_translation|UnsatisfiedLinkError|arm64-v8a|armeabi-v7a|ARM 翻译层|ARM translation layer|ARM 转译层|capa de traducción ARM|traducción ARM|反模拟|反仿真|反调试|anti[-_ ]?emulat|emulator.?detect|safetynet|play.?integrity/i;
const ADB_RE = /ADB_UNAUTHORIZED|unauthorized|允许 USB 调试|调试授权|depuración USB|autorización de depuración/i;
const SOUND_RE = /audio|AUDIO|sound|声音|音量|静音|sonido|volumen|silenci|Audiosrv/i;
// 0xC0000135 / DLL 加载失败： Decimal 3221225781 也要认，诊断里两种写法都出现
const DLL_RE = /0x0?c0000135|3221225781|STATUS_DLL_NOT_FOUND|DLL 加载失败|依赖 DLL|missing DLL|MSVCP140|VCRUNTIME|FaultingModuleName|error al cargar dll|dependencia dll/i;

/** 自动检测的问题 code → 章节 id */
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
  // 诊断分类里 0xC0000135 归在 code='DLL'；缺 VC++ 实测项归 vcRedist
  DLL: 'dll',
  vcRedist: 'dll',
});

// Launch errors do not always include Android error codes. Identify the known
// catalog template in any supported catalog instead of matching translated words.
const LOCALIZED_ERROR_TOPICS = {
  'adb.launch.antiEmulator': 'arm',
  'adb.launch.translationCrash': 'arm',
  'adb.launch.missingNativeLib': 'arm',
  'engine.adbUnauthorized.title': 'adb',
  'engine.adbUnauthorized.hint': 'adb',
};
function topicForLocalizedError(text) {
  for (const locale of ['zh-CN', 'en', 'es', 'pt-BR', 'ru']) {
    const catalog = getCatalog(locale);
    for (const [key, topic] of Object.entries(LOCALIZED_ERROR_TOPICS)) {
      const pattern = catalog[key].split(/\{\d+\}/g)
        .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('[\\s\\S]*?');
      if (new RegExp('^' + pattern + '$').test(text)) return topic;
    }
  }
  return null;
}

/** 兜底：用标题/详情里的关键字再判一次，覆盖 doctor:selfCheck 的旧 code */
function topicByText(text) {
  const s = String(text || '');
  const localized = topicForLocalizedError(s);
  if (localized) return localized;
  if (ARM_RE.test(s)) return 'arm';
  if (ADB_RE.test(s)) return 'adb';
  if (SOUND_RE.test(s)) return 'sound';
  if (DLL_RE.test(s)) return 'dll';
  if (/INSTALL_FAILED|INSTALL_PARSE|签名|安装包|APK 损坏/i.test(s)) return 'install';
  if (/硬件加速|虚拟机监控程序|WHPX|AEHD|hypervisor|accel/i.test(s)) return 'accel';
  if (/attach failed|emu:0|旋转|嵌入|打不开|没反应|图标/i.test(s)) return 'startup';
  if (/磁盘|空间|disk|共享目录|数据分区/i.test(s)) return 'storage';
  if (/网络|联网|DNS|下载源/i.test(s)) return 'network';
  return 'overview';
}

/** 自动检测问题 → 教程章节 */
function topicForIssue(issue) {
  if (!issue) return TOPICS.overview;
  const code = String(issue.code || '');
  let id = ISSUE_MAP[code];
  // 启动失败要看真实原因：ARM 翻译层崩溃有专属章节，不能一律甩给「打不开」
  if (!id || code === 'runtime.bootFailed' || code === 'logs.errors') {
    id = topicByText(`${issue.title || ''} ${issue.detail || ''}`);
    if (id === 'overview' && code === 'runtime.bootFailed') id = 'startup';
    if (id === 'overview' && code === 'logs.errors') id = 'other';
  }
  return TOPICS[id] || TOPICS.overview;
}

/** 安装/运行原始报错 → 教程章节 */
function topicForError(text) {
  const s = String(text || '');
  if (!s.trim()) return TOPICS.overview;
  const localized = topicForLocalizedError(s);
  if (localized) return TOPICS[localized];
  if (ARM_RE.test(s)) return TOPICS.arm;
  if (ADB_RE.test(s)) return TOPICS.adb;
  if (SOUND_RE.test(s)) return TOPICS.sound;
  if (DLL_RE.test(s)) return TOPICS.dll;
  if (/INSTALL_|PARSE_FAILED|安装失败|Install failed|签名|安装包|error de instalación|firma|paquete/i.test(s)) return TOPICS.install;
  // 启动失败的报错会把「已尝试」的参数列表一起带出来，里面常有「硬件加速」四个字。
  // 那是启动计划，不是故障原因；先在文字里认出「启动失败」，避免把纯超时误导到 6.1。
  if (/多次尝试仍未能启动|开机超时|no se pudo iniciar el runtime|failed to (start|boot) the runtime|boot (timed out|timeout)/i.test(s)) {
    return TOPICS.startup;
  }
  if (/attach failed|emu:0|device not found|旋转窗口|ventana de rotación|no se encontró el dispositivo/i.test(s)) return TOPICS.startup;
  return topicByText(s) === 'overview' ? TOPICS.install : TOPICS[topicByText(s)];
}

/**
 * 统一入口：渲染层只传它手里有的东西（code / error / topic），
 * 主进程永远拿回一个受信任的章节锚点。
 */
function resolve(payload, locale = 'es') {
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
    anchor: anchorFor(topic.id, locale),
    title: t('manual.topic.' + topic.id),
    reason: String(p.reason || ''),
  };
}

/** 手册文件：中文用上游中文版，西班牙语用本分支的 manual.html，其余用英文版。 */
function fileForLocale(locale) {
  const code = String(locale || '').toLowerCase();
  if (code === 'zh' || code === 'zh-cn') return 'manual.zh-CN.html';
  if (code === 'es' || code.startsWith('es-')) return 'manual.html';
  return 'manual.en.html';
}

module.exports = {
  TOPICS, ZH_ANCHORS, ISSUE_MAP, topicForIssue, topicForError, topicByText, resolve, anchorFor, fileForLocale,
};
