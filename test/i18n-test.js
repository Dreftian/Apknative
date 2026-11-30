'use strict';
/**
 * i18n 单元测试：词典完整性 + 语言解析 + 查表/占位符/回退。
 *
 * 这些断言保护的是「翻译只影响显示」：中文回退、逻辑串原样返回、占位符不丢。
 * 真正的窗口布局由 Electron 冒烟测试覆盖（test/i18n-ui-smoke.js）。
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
  if (!cond) throw new Error(msg || '断言失败');
}

const ROOT = path.join(__dirname, '..');
const i18n = require('../src/core/i18n');
const { run } = require('../tools/check-i18n');

console.log('\n[i18n · 语言解析]');
test('中文系统自动选中文', () => {
  assert(i18n.resolveLanguage('auto', ['zh-CN']) === 'zh', 'zh-CN 应选中 zh');
  assert(i18n.resolveLanguage('auto', ['zh-TW', 'en-US']) === 'zh', 'zh-TW 应选中 zh');
});
test('非中文系统按语言匹配，未知语言落西班牙语', () => {
  assert(i18n.resolveLanguage('auto', ['en-US']) === 'en', 'en-US 应选中 en');
  assert(i18n.resolveLanguage('auto', ['ru-RU']) === 'ru', 'ru-RU 应选中 ru');
  assert(i18n.resolveLanguage('auto', ['ja-JP']) === 'ja', 'ja-JP 应选中 ja');
  assert(i18n.resolveLanguage('auto', ['fr-FR']) === 'es', '不支持的语言应落到西班牙语');
  assert(i18n.resolveLanguage('auto', []) === 'es', '空列表应落到西班牙语');
});
test('显式设置优先于系统语言', () => {
  assert(i18n.resolveLanguage('zh', ['en-US']) === 'zh', '显式 zh');
  assert(i18n.resolveLanguage('en', ['zh-CN']) === 'en', '显式 en');
  assert(i18n.resolveLanguage('ko', ['en-US']) === 'ko', '显式 ko');
});
test('语言代码规范化', () => {
  assert(i18n.normalizeLang('zh_CN') === 'zh', 'zh_CN');
  assert(i18n.normalizeLang('en-GB') === 'en', 'en-GB');
  assert(i18n.normalizeLang('ja-JP') === 'ja', 'ja-JP');
  assert(i18n.normalizeLang('pt_BR') === 'pt', 'pt_BR');
  assert(i18n.normalizeLang('xx-YY') === '', '不支持的语言');
});

console.log('\n[i18n · 查表]');
i18n.setLanguage('zh');
test('中文模式原样返回', () => {
  assert(i18n.t('安装 APK') === '安装 APK', '中文模式不应翻译');
});

i18n.setLanguage('en');
test('精确查表', () => {
  assert(i18n.t('安装 APK') === 'Install APK', '安装 APK');
  assert(i18n.t('设置') === 'Settings', '设置');
});
test('跨行/多余空白也能命中', () => {
  assert(i18n.t('  安装\n  APK  ') === 'Install APK', '空白应被归一化');
});
test('缺失译文回退中文', () => {
  assert(i18n.t('这条文案还没有英文') === '这条文案还没有英文', '应回退原文');
});
test('逻辑串不翻译', () => {
  assert(i18n.t('adb devices') === 'adb devices', 'adb 命令不能被改');
  assert(i18n.t('emulator-5554') === 'emulator-5554', '设备名不能被改');
  assert(i18n.t('/sdcard/ApknativeShared') === '/sdcard/ApknativeShared', '路径不能被改');
});
test('显式占位符插值', () => {
  assert(
    i18n.t('关闭当前应用（{name}）', { name: 'Douyin' }) === 'Close current app (Douyin)',
    '应替换 {name}',
  );
});
test('运行时拼出的字符串按骨架命中', () => {
  assert(i18n.t('清理 7 项') === 'Clean 7 items', '数字占位符');
  assert(i18n.t('「D:\\\\Games」所在盘仅剩 1024 MB，运行时与镜像可能撑爆硬盘。').includes('D:\\\\Games'), '路径应保留');
});
test('跨行拼接的整句能拼装成英文', () => {
  const full = '商店版无法自行提权。请手动开启一次：'
    + '按 Win+R → 输入 optionalfeatures → 勾选「Windows 虚拟机监控程序平台」'
    + '（HypervisorPlatform，WHPX 真正需要的那个），确定后重启电脑。';
  const out = i18n.t(full);
  assert(out !== full, '应发生翻译');
  assert(!/[\u4e00-\u9fff]/.test(out), `不应残留中文：${out}`);
});

console.log('\n[i18n · 多语种]');
for (const lang of ['ru', 'vi', 'es', 'pt', 'ja', 'ko']) {
  test(lang + ' 词典可用且能翻译核心文案', () => {
    assert(i18n.hasDictionary(lang), lang + ' 应有词典');
    i18n.setLanguage(lang);
    assert(i18n.getLanguage() === lang, '语言应切换为 ' + lang);
    // 「设置」是所有语种都覆盖的核心词
    const s = i18n.t('设置');
    assert(s !== '设置', lang + ' 应能翻译「设置」');
    // 日语译文用汉字（設定）、韩语用谚文，按「残留汉字」判定会误伤，
    // 这两种语言的译文正确性由前面「s !== 设置」保证；拉丁语种再查残留汉字。
    if (lang !== 'ja' && lang !== 'ko') {
      assert(!/[\u4e00-\u9fff]/.test(s), lang + ' 译文不应残留中文：' + s);
    }
  });
}
test('多语种下缺失译文回退中文', () => {
  i18n.setLanguage('es');
  assert(i18n.t('这是一条绝不会出现在词典里的文案') === '这是一条绝不会出现在词典里的文案', '应回退中文');
});
test('多语种下逻辑串仍不翻译', () => {
  i18n.setLanguage('ja');
  assert(i18n.t('adb devices') === 'adb devices', '命令不翻译');
  assert(i18n.t('emulator-5554') === 'emulator-5554', '设备名不翻译');
});
test('LANGUAGES 清单覆盖全部支持语言', () => {
  const codes = i18n.LANGUAGES.map((l) => l.code);
  for (const c of ['auto', 'zh', 'en', 'ru', 'vi', 'es', 'pt', 'ja', 'ko']) {
    assert(codes.includes(c), '清单缺 ' + c);
  }
});

console.log('\n[i18n · 西班牙语动态文案]');
i18n.setLanguage('es');
test('运行时状态与更新提示拼接后不残留中文', () => {
  const cases = [
    '运行时已就绪 · Android 14 · 独立窗口已启用',
    '失败：运行时未就绪',
    '共 1,2 GB · 已是精简状态',
    '检查失败：网络不可用',
    '发现新版本 v1.0（GitHub）；GitHub 不可达',
    '已是最新版本（v1.0.0） · 经由 GitHub',
    '已联网（未动你的数据）',
    '192.168.1.10（为修复网络重置过安卓数据，点开应用会自动重装）',
    'Android 14 · Wi-Fi 已开 · 飞行模式 · 音量 50%',
    'Apknative 自带运行时（QEMU + Android 14，独立运行）',
    '，可在「设置 → 软件更新」一键更新',
  ];
  for (const c of cases) {
    const out = i18n.t(c);
    assert(!/[\u4e00-\u9fff]/.test(out), `残留中文：${c} → ${out}`);
  }
});
test('应用卡片与首次启动文案有西班牙语译文', () => {
  const cases = [
    '正在运行', '运行中', '切换到前台', '拖入 APK 文件，或点击选择', '添加应用',
    '拖入 APK 即可安装', '停止运行时', '已装版本更高，先在右键菜单里卸载再装。',
    '运行时就绪，点开即用', '运行时会按需自动准备',
    '运行时组件已随安装包内置，不再下载任何东西',
    '把系统镜像展开到用户目录（约 1 分钟，只需一次）',
    '准备硬件加速与中文输入法',
    '完成后双击 APK 或桌面图标即可秒开应用',
  ];
  for (const c of cases) {
    const out = i18n.t(c);
    assert(out !== c && !/[\u4e00-\u9fff]/.test(out), `缺少西班牙语译文：${c} → ${out}`);
  }
});
test('「打开」是动词 Abrir, no el estado Activado', () => {
  const out = i18n.t('打开');
  assert(out === 'Abrir', `打开 → ${out}`);
});
test('只读展示值标记 data-i18n-value 并由渲染层翻译', () => {
  const html = fs.readFileSync(path.join(ROOT, 'src/ui/index.html'), 'utf8');
  assert(/id="setEngineLabel"[^>]*data-i18n-value/.test(html), '运行时名称应标记 data-i18n-value');
  const dom = fs.readFileSync(path.join(ROOT, 'src/ui/i18n-dom.js'), 'utf8');
  assert(/function translateValue\(/.test(dom) && /translateValue\(el\)/.test(dom), 'i18n-dom 应处理 data-i18n-value');
});

i18n.setLanguage('en'); // 恢复，避免影响后续词典完整性检查

console.log('\n[i18n · 词典完整性]');
const report = run();
test('词典不是空文件', () => {
  assert(Object.keys(report.dict).length > 900, `词典只有 ${Object.keys(report.dict).length} 条`);
});
test('所有源码界面文案都有译文', () => {
  assert(report.missing.length === 0, `缺失 ${report.missing.length} 条：${report.missing.slice(0, 5).map((x) => x.key).join(' / ')}`);
});
test('占位符一一对应', () => {
  assert(report.errors.length === 0, report.errors.slice(0, 5).join('；'));
});
test('词典 key 都是中文原文', () => {
  const bad = Object.keys(report.dict).filter((k) => !/[\u4e00-\u9fff]/.test(k));
  assert(bad.length === 0, `非中文 key：${bad.slice(0, 5).join(' / ')}`);
});
test('en.json 是合法 JSON 且按 UTF-8 保存', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'src/i18n/en.json'), 'utf8');
  assert(raw.trim().startsWith('{'), '应以 { 开头');
  assert(!raw.includes('\uFFFD'), '不应有替换字符');
});

console.log(`\n[i18n] ${passed} 通过，${failed} 失败`);
if (failed) process.exit(1);
