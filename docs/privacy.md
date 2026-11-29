# Política de privacidad de Apknative / Privacy Policy

Última actualización: 2026-11-22

## Español (Latinoamérica)

Apknative es un ejecutor de aplicaciones Android que funciona en tu equipo. Nuestro principio es simple: **no recopilamos, no subimos y no compartimos tus datos personales.**

### 1. Qué no recopilamos

- No recopilamos cuentas, nombres, correos electrónicos ni números de teléfono (la aplicación no tiene sistema de cuentas).
- No recopilamos identificadores del dispositivo, identificadores de publicidad ni ubicación.
- No integramos SDK de estadísticas, telemetría, informes de fallos ni publicidad.
- No enviamos datos a ningún servidor propio (la aplicación no tiene servidores propios).

### 2. Datos guardados en el equipo

Los siguientes datos solo se guardan en tu computadora y nunca salen del dispositivo:

| Ubicación | Contenido |
|---|---|
| `%APPDATA%\apknative` (instalador / portable) | Imagen del sistema Android, apps instaladas, datos de las apps e instantáneas |
| `%USERPROFILE%\Apknative\data` (versión de Microsoft Store) | Los mismos datos, fuera de AppData para evitar la virtualización de escritura de MSIX |
| `%USERPROFILE%\ApknativeShared` | Carpeta compartida con sincronización bidireccional con `/sdcard/ApknativeShared` dentro de Android |

Desinstalar la versión de Microsoft Store no borra automáticamente esas carpetas; puedes eliminarlas manualmente cuando quieras.

### 3. Comportamiento de red

- **Versión de Microsoft Store**: el paquete incluye todo el runtime; el primer inicio solo extrae archivos localmente y no descarga contenido ejecutable. Las actualizaciones las entrega Microsoft Store.
- **Instalador / portable**: solo se consultan las releases de GitHub al usar «Buscar actualizaciones»; la versión ligera descarga el paquete de runtime desde las releases del proyecto en el primer inicio. Las solicitudes contienen únicamente la versión y los encabezados HTTP estándar necesarios para la descarga.
- El acceso a la red de las apps Android lo decide cada app. El tráfico usa NAT en modo usuario de QEMU sobre la red del equipo; Apknative no inspecciona ni conserva su contenido.

### 4. Terceros

Las apps Android que ejecutas con Apknative las proporcionan sus propios desarrolladores y se rigen por sus propias políticas de privacidad. Apknative no controla ni representa a esas apps de terceros.

### 5. Menores

La aplicación no está dirigida a menores de 13 años y no recopila información de menores de forma intencional.

### 6. Cambios y contacto

Si la política cambia, se actualizará esta página y la fecha de «Última actualización».
Para preguntas o problemas, abre un issue en <https://github.com/Dreftian/Apknative/issues>.

---

## English

Apknative is a locally running Android app runner. Our principle is simple: **we do not collect, upload, or share your personal data.**

### 1. What we do not collect

- No account system, no identity data, no device identifiers, no advertising ID, no location.
- No analytics, telemetry, crash-reporting, or advertising SDKs.
- No data is sent to any server operated by us; we do not operate one.

### 2. Data stored on your device

| Path | Content |
|---|---|
| `%APPDATA%\apknative` (installer / portable) | Android system image, installed apps, app data, snapshots |
| `%USERPROFILE%\Apknative\data` (Microsoft Store build) | The same data, kept outside AppData to avoid MSIX write virtualization |
| `%USERPROFILE%\ApknativeShared` | Shared folder synced both ways with `/sdcard/ApknativeShared` inside Android |

Uninstalling the Microsoft Store build does not delete these folders automatically; you can remove them manually at any time.

### 3. Network behaviour

- **Microsoft Store build**: all runtime components are bundled; the first launch only extracts files locally and downloads no executable content. Updates are delivered by Microsoft Store.
- **Installer / portable build**: GitHub release endpoints are contacted only when you check for updates; the lightweight build downloads the runtime package from the project releases on first launch. Requests contain only the version and the standard HTTP headers required for the download.
- Network access from Android apps is decided by those apps. Traffic uses QEMU user-mode NAT over the host network; Apknative does not inspect or retain it.

### 4. Third parties

Android apps you run are provided by their own developers and governed by their own privacy policies. Apknative does not control or represent those third-party apps.

### 5. Children

The application is not directed to children under 13 and does not intentionally collect information from children.

### 6. Changes and contact

If this policy changes, this page and the “Last updated” date will be revised.
For questions or issues, open an issue at <https://github.com/Dreftian/Apknative/issues>.
