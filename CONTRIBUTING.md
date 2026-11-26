# Guía de contribución

Agradecemos tus problemas (issues) y solicitudes de extracción (pull requests). El principio fundamental de **Apknative** es: **entorno ultraligero sin dependencias externas y comportamiento predecible**. Lee las siguientes pautas antes de comenzar.

## Entorno de desarrollo

- Windows 10/11 x64
- Node.js ≥ 20
- `npm install && npm start`

## Comprobación previa al envío

```powershell
npm test          # Pruebas unitarias de Node + pruebas de enlace del motor (sin conexión a Internet ni VM)
```

Al realizar cambios en la interfaz de usuario, se recomienda ejecutar una captura de pantalla de comprobación rápida:

```powershell
electron . --smoke test\shot.png
```

## Convenciones de código

- **壳层不引入第三方运行时依赖**。`src/core/` 下的 ZIP / AXML / ARSC / PNG / ICO 解析都是手写的，
  新增功能时优先考虑「能不能用 Node 内置模块写完」，避免为了小功能拉进一个大包。
- 渲染层是原生 HTML/CSS/JS，不使用前端框架。
- 与安卓侧交互一律走 `src/core/adb.js`，不要在各处直接拼 adb 命令。
- 主进程与渲染进程之间只通过 `preload.js` 暴露的白名单通道通信，保持 `contextIsolation` 开启。
- 注释与 UI 文案使用中文，标识符使用英文。
- **界面本地化（i18n）**：源码里的界面文案继续写中文；英文译文集中放在 `src/i18n/en.json`，
  key 就是中文原文。只翻译**显示层**，不要让译文参与逻辑判断：
  - 新增/修改界面文案后运行 `npm run i18n:extract` 补齐 key，再填译文；
  - `npm run i18n:check` 会校验缺失条目、占位符对应关系和词典格式，CI 也会跑；
  - adb/emulator 命令、日志解析正则、包名、路径、配置键、IPC 通道**不要**放进词典；
  - 带插值的文案用 `{name}` / `{0}` 占位符，译文里的占位符必须与原文一一对应；
  - 语言设置默认 `auto`（中文系统中文，其它系统英文），老用户升级保持中文；
  - 双语 UI 冒烟：`npm run test:ui:en`（需要 Electron 二进制，纯 Node 的 `npm test` 不跑）；
  - 内置手册目前仍是中文，后续可以单独提交手册翻译。

## Convenciones de prueba

- Cuando no se detecte un archivo APK real, las pruebas omitirán automáticamente el análisis de APK. Para cubrirlas, define la variable de entorno:

```powershell
$env:APKSTART_TEST_APK="C:\ruta\a\cualquier.apk"; npm test
```

- No realices peticiones a Internet en las pruebas. Aquellas que requieran comportamiento de red deben iniciar un servidor local `http` (ver `test/engine-test.js`).

## Mensajes de confirmación (Commits)

Utiliza el estándar Conventional Commits, por ejemplo:

```
feat(engine): soporte para importar disco qcow2 desde ruta personalizada
fix(axml): corregir desplazamiento base en la tabla de atributos
docs: actualizar instrucciones de habilitación de WHPX
```

## Aspectos legales y límites

- Este proyecto no distribuye imágenes del sistema Android, binarios de QEMU ni componentes propietarios de Google; todos son descargados según sea necesario por el usuario desde fuentes oficiales.
- No envíes APKs comerciales, herramientas de craqueo ni material que infrinja derechos de autor de terceros al repositorio.
