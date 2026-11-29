# Guía de contribución

Las issues y los pull requests son bienvenidos en <https://github.com/Dreftian/Apknative>. El principio del proyecto es **contenedor ligero y comportamiento predecible**, así que lee primero estas convenciones.

## Entorno de desarrollo

- Windows 10/11 x64
- Node.js ≥ 20
- `npm install && npm start`

## Comprobaciones antes de enviar

```powershell
npm test          # Pruebas unitarias en Node puro + pruebas de la cadena del motor (sin red ni máquina virtual)
```

Si el cambio afecta la interfaz, conviene ejecutar además la captura de humo para confirmar que no se rompió el diseño:

```powershell
electron . --smoke test\shot.png
```

## Convenciones de código

- **El contenedor mantiene las dependencias de terceros al mínimo.** Los analizadores de ZIP / AXML / ARSC / PNG / ICO de `src/core/` están escritos a mano. Antes de agregar una función, pregúntate si se puede resolver con los módulos integrados de Node; evita arrastrar un paquete grande por una función pequeña.
- La capa de renderizado es HTML/CSS/JS nativo, sin frameworks de frontend.
- Toda interacción con el lado Android pasa por `src/core/adb.js`; no armes comandos adb directamente en otros lugares.
- El proceso principal y el de renderizado se comunican solo por los canales de la lista blanca que expone `preload.js`; mantén `contextIsolation` activado.
- Los comentarios y los textos de interfaz del código fuente se escriben en chino; los identificadores, en inglés.
- **Localización de la interfaz (i18n)**: los textos de interfaz del código fuente siguen en chino; las traducciones se guardan en `src/i18n/<código>.json` (`en`, `ru`, `vi`, `es`, `pt`, `ja`, `ko`), y la clave es el texto original en chino. Solo se traduce la **capa de presentación**; las traducciones nunca participan en decisiones de lógica:
  - después de agregar o modificar un texto de interfaz, ejecuta `npm run i18n:extract` para completar las claves y luego llena las traducciones;
  - `npm run i18n:check` valida entradas faltantes, la correspondencia de marcadores y el formato del diccionario; CI también lo ejecuta;
  - los comandos de adb/emulator, las expresiones regulares de los logs, los nombres de paquete, las rutas, las claves de configuración y los canales IPC **no** van en el diccionario;
  - los textos con interpolación usan marcadores `{name}` / `{0}`; los marcadores de la traducción deben corresponder uno a uno con el original;
  - el idioma predeterminado es `es` (español); la opción `auto` sigue el idioma del sistema cuando está disponible y, si no, usa español. Las instalaciones existentes migran a español y pueden cambiarlo en Configuración;
  - prueba de humo de la interfaz: `npm run test:ui` (chino) y `npm run test:ui:en` (inglés); requieren el binario de Electron, `npm test` en Node puro no las ejecuta;
  - el manual integrado (`docs/USER-MANUAL.md` → `src/ui/manual.html`) está en español; si agregas o cambias capítulos, actualiza también los anclajes de `src/core/manual.js` y ejecuta `node test/manual-test.js`.

## Convenciones de pruebas

- Si no hay un APK real disponible, las pruebas omiten automáticamente la parte de análisis de APK. Para cubrirla, define la variable de entorno apuntando a cualquier APK:

```powershell
$env:APKSTART_TEST_APK="C:\path\to\any.apk"; npm test
```

- No accedas a la red desde las pruebas. Si una prueba necesita comportamiento de red, levanta un servidor `http` local (ver `test/engine-test.js`).

## Mensajes de commit

Usa el estilo Conventional Commits, por ejemplo:

```
feat(engine): permitir importar discos qcow2 desde una ruta personalizada
fix(axml): corregir el desplazamiento de la base de la tabla de atributos
docs: agregar instrucciones para activar WHPX
```

## Legalidad y alcance

- El repositorio no incluye imágenes del sistema Android, binarios de QEMU ni componentes de Google. Los paquetes de distribución los incorporan desde sus fuentes oficiales durante la compilación; el usuario también puede descargarlos en su equipo según los necesite.
- Las descargas oficiales se publican únicamente en GitHub Releases: <https://github.com/Dreftian/Apknative/releases>.
- No envíes al repositorio APK comerciales, herramientas de cracking ni contenido que infrinja derechos de autor de terceros.
