# Apknative · Manual de uso y solución de problemas

> Versión: v1.0.1 · Plataforma: Windows 10/11 x64 · Actualizado: 2026-12-03
>
> Apknative es un ejecutor de aplicaciones Android para Windows: **instala apps Android como si fueran programas nativos de Windows, las pone en el escritorio y las abre con doble clic.**
> Este manual explica primero cómo usarlo y después ofrece soluciones ordenadas por «síntoma». Todos los pasos corresponden a botones y menús que existen en la aplicación.

---

## Índice

1. [Apknative en 30 segundos](#1-apknative-en-30-segundos)
2. [Instalación y primer inicio](#2-instalacion-y-primer-inicio)
3. [Uso diario](#3-uso-diario)
4. [Tres conceptos clave para entender los errores](#4-tres-conceptos-clave-para-entender-los-errores)
5. [Primer paso ante un problema: revisión y detección automática](#5-primer-paso-ante-un-problema-revision-y-deteccion-automatica)
6. [Soluciones a problemas comunes](#6-soluciones-a-problemas-comunes)
   - [6.1 Aviso de «aceleración por hardware no habilitada» / el inicio es muy lento](#61-aviso-de-aceleracion-por-hardware-no-habilitada-el-inicio-es-muy-lento)
   - [6.2 Error de instalación (INSTALL_FAILED_*)](#62-error-de-instalacion-install-failed)
   - [6.3 La imagen del sistema no tiene la capa de traducción ARM / las apps ARM no se instalan o se cierran](#63-la-imagen-del-sistema-no-tiene-la-capa-de-traduccion-arm-las-apps-arm-no-se-instalan-o-se-cierran)
   - [6.4 adb no autorizado (permitir depuración USB)](#64-adb-no-autorizado-permitir-depuracion-usb)
   - [6.5 El icono no hace nada / el inicio se queda girando / aparece una ventana con botón de rotación](#65-el-icono-no-hace-nada-el-inicio-se-queda-girando-aparece-una-ventana-con-boton-de-rotacion)
   - [6.6 Tabla rápida de otros problemas de inicio](#66-tabla-rapida-de-otros-problemas-de-inicio)
   - [6.7 La aplicación se queda sin sonido / el volumen es muy bajo](#67-la-aplicacion-se-queda-sin-sonido-el-volumen-es-muy-bajo)
   - [6.8 La versión de Microsoft Store no inicia / 0xC0000135 (error al cargar DLL)](#68-la-version-de-microsoft-store-no-inicia-0xc0000135-error-al-cargar-dll)
   - [6.9 La aplicación no puede usar el micrófono / no se puede llamar ni grabar](#69-la-aplicacion-no-puede-usar-el-microfono-no-se-puede-llamar-ni-grabar)
   - [6.10 Renderizado con GPU dedicada o integrada (preferencia de gráficos)](#610-renderizado-con-gpu-dedicada-o-integrada-preferencia-de-graficos)
   - [6.11 Idioma de la interfaz](#611-idioma-de-la-interfaz)
   - [6.12 Usar una imagen del sistema descargada por tu cuenta](#612-usar-una-imagen-del-sistema-descargada-por-tu-cuenta)
7. [Referencia de línea de comandos](#7-referencia-de-linea-de-comandos)
8. [Datos y directorios](#8-datos-y-directorios)
9. [Ayuda y comentarios](#9-ayuda-y-comentarios)

---

## 1. Apknative en 30 segundos

```
Icono del escritorio (icono real de la app, .lnk)
      │ doble clic
      ▼
Apknative.exe --launch <paquete>
      │ ¿El entorno de Android no está activo? → se inicia solo (emulador Android 14, incluido o descargado la primera vez)
      ▼
Abre la app según el punto de entrada que resuelve el sistema (no la MainActivity fija del APK)
      ▼
Ventana del emulador = ventana de la app (título, icono, proporción vertical, pantalla completa centrada)
```

**Sus características**

- 🖱️ **Doble clic en un .apk para instalar**: al registrar la asociación de archivos en el Explorador, haces doble clic en el APK → se analiza → se instala → se crea el icono del escritorio.
- 🧩 **Un icono de escritorio por app**: el icono se extrae del APK sin conexión y hacer doble clic en él abre la app directamente.
- 🪟 **La app es una ventana**: renderizado nativo, pantalla completa a la altura de la pantalla y centrada; en modo ventana se puede arrastrar y cambiar de tamaño, y cada app recuerda el suyo.
- 🔍 **Windows la encuentra**: dos accesos directos, en el escritorio y en el menú Inicio (`Programas\Apknative\`).
- 📁 **Datos compartidos**: `%USERPROFILE%\ApknativeShared` ↔ `/sdcard/ApknativeShared`, sincronización en ambos sentidos.
- 🪶 **Entorno incluido**: no depende de MuMu, LDPlayer, WSA ni ningún otro emulador instalado en tu equipo.

> Nota: Apknative es un fork en español de ApkStart, mantenido en el tiempo libre del autor, de código abierto, gratuito y sin anuncios. Es normal encontrar problemas; este manual existe para eso.

---

## 2. Instalación y primer inicio

### 2.1 Elige la versión adecuada

Las descargas se publican en GitHub Releases:

- GitHub: `github.com/Dreftian/Apknative/releases`

| Formato | Archivo | Cuándo elegirlo |
|---|---|---|
| **Versión de Microsoft Store** | `Apknative_<versión de cuatro partes>_x64.msix` | Se instala desde Microsoft Store. Incluye el entorno completo; tras instalar no necesita internet y las actualizaciones las gestiona la tienda. |
| **Portable completa** | `Apknative-v*-win64-full.zip` (unos 830 MB, ~1.3 GB descomprimida) | No quieres instalar ni esperar descargas: la descomprimes y usas; el entorno va incluido. |
| **Instalador** | `Apknative-v*-Setup.exe` (unos 1.3 GB) | Quieres accesos directos en el escritorio y el menú Inicio, además de una entrada de desinstalación. |
| **Portable ligera** | `Apknative-v*-win64-portable.zip` (96 MiB, ~227 MB descomprimida) | Solo quieres probar; el entorno se descarga en el primer inicio. |

> ⚠️ **Usa siempre la versión más reciente (v1.0.1)**. Las versiones antiguas (0.5.x y anteriores) no incluyen el entorno y buscan o descargan 1.5 GB en cada inicio, o usan la ventana integrada por defecto: de ahí vienen los típicos «va muy lento», «no abre» y «aparece una ventana con un botón de rotación». Si actualizas desde una versión antigua, confirma que los iconos del escritorio apunten a la carpeta del programa nuevo.

### 2.2 Qué ocurre en el primer inicio

0. **(Instalación nueva) Selector de idioma**: la primera vez aparece una tarjeta para elegir el idioma, con **Español** preseleccionado. También puedes elegir chino simplificado, inglés, ruso, vietnamita, portugués, japonés, coreano o «Seguir el sistema». Se aplica al instante y se recuerda; puedes cambiarlo cuando quieras en Configuración → General y instalación → Idioma de la interfaz. Si actualizas desde una versión anterior, la tarjeta no aparece y el idioma se mantiene.
1. **(Solo portable ligera) Descarga del entorno**: adb, Android Emulator y la imagen de Android 14. La fuente oficial suele dar más de 10 MB/s; se descarga en 8 fragmentos con reanudación. Las versiones completa y de Microsoft Store omiten este paso.
2. **Primera extracción de la imagen**: la imagen xz se extrae en `%APPDATA%\apknative\system-images` (unos 20 segundos, solo una vez).
3. **Primera creación de `/data`**: Apknative genera sus propios datos de usuario ext4 con cifrado y etiquetas SELinux (la imagen oficial solo trae un marcador de 1 MB).
4. **Arranque automático**: después, abrir una app se reduce a un `am start`; el arranque en frío tarda unos 23 segundos y unos 10 segundos si acierta la instantánea.

> El primer inicio lento es normal: es un costo único. Después, todo abre en segundos.

---

## 3. Uso diario

### 3.1 Instalar aplicaciones

Elige una de estas tres formas:

- **Haz doble clic en el archivo APK** (primero registra la asociación: Configuración → Integración con el sistema → Asociar archivos .apk);
- En la ventana principal, elige «Instalar aplicación»;
- Línea de comandos: `Apknative.exe <ruta\al.apk>`.

Admite paquetes divididos `.apks` / `.xapk` (usa `install-multiple` automáticamente). Al terminar, crea los accesos directos del escritorio y del menú Inicio.

### 3.2 Abrir aplicaciones

Haz doble clic en el icono del escritorio. Todas las apps comparten el mismo entorno, así que **la segunda app abre casi al instante**.

### 3.3 Ventana y pantalla

| Acción | Cómo |
|---|---|
| Alternar pantalla completa / ventana | `F11` o el menú del icono de la bandeja. La pantalla completa solo amplía la ventana, no cambia la proporción de la imagen |
| Girar horizontal / vertical | `Ctrl+Alt+R` (global) o el botón de rotación de la barra de título; la app recuerda la orientación |
| Pantalla completa automática | Configuración → Pantalla y ventana → Pantalla completa automática (funciona mejor con «Forzar orientación») |
| Forzar horizontal / vertical | Configuración → Pantalla y ventana → Orientación de pantalla |

> Solo se reinicia el entorno cuando la orientación del panel y la de la app no coinciden (unos 40 segundos; la barra de título avisa). Las apps con la misma orientación abren al instante después.

### 3.4 Atajos de teclado

| Tecla | Acción |
|---|---|
| `F11` | Alternar pantalla completa / modo ventana |
| `Ctrl+Alt+R` | Girar la app actual entre horizontal y vertical |
| `Ctrl+R` | Rotar dentro de la ventana contenedora (en modo de ventana nativa usa `Ctrl+Alt+R`) |

### 3.5 Archivos compartidos (Windows ↔ Android)

La carpeta `%USERPROFILE%\ApknativeShared` del equipo y `/sdcard/ApknativeShared` dentro de Android se sincronizan en ambos sentidos en segundos.
Entrada: Configuración → Integración y archivos → Intercambio de archivos (puedes «Sincronizar ahora» o «Abrir carpeta»).

### 3.6 Navegación por la configuración

La configuración se organiza en ocho categorías y tiene un buscador en la parte superior (escribe «horizontal», «memoria», «proxy» y verás resultados de todas las categorías):

| Categoría | Contenido principal |
|---|---|
| General y instalación | Entorno y ambiente, configuración en un clic, inicio automático, uso de disco y limpieza |
| Pantalla y ventana | Modo de pantalla, pantalla completa automática, orientación, diseño de tableta, modo de ventana |
| Controles y entrada | Botones del mouse, asignación de teclado |
| Rendimiento y recursos | Estrategia de recursos, preferencia de GPU (dedicada/integrada), micrófono, calidad, partición de datos (hasta 1 TB), idioma del sistema, instantáneas, precalentamiento |
| Red | Actualizaciones y fuentes de descarga, espejos de aceleración, número de hilos |
| Diagnóstico y reparación | Revisión del equipo, controladores/parches de compatibilidad, detección automática |
| Integración y archivos | Directorio general de datos (migración con un clic), escritorio y apps, intercambio de archivos, integración con el sistema |
| Actualizaciones y Acerca de | Actualizaciones del software, Acerca de |
| Laboratorio | Root con Magisk (experimental), ventanas nativas múltiples (experimental), cantidad de apps en segundo plano |

> **Laboratorio · Multiapp (experimental)**: al activarlo, una app nueva ya no cierra la anterior; varias apps pueden quedar en segundo plano, volver cuando quieras y conservar la sesión. Como el entorno de Android solo tiene una ventana de emulador, en cada momento sigue habiendo una sola app visible en primer plano; no son ventanas realmente en paralelo. Activarlo aumenta el consumo de memoria. Viene desactivado; si buscas estabilidad, puedes ignorarlo.

### 3.7 Actualizaciones en línea

Configuración → Actualizaciones y Acerca de → Buscar actualizaciones, o clic derecho en el icono de la bandeja → Buscar actualizaciones. La actualización consulta GitHub Releases, elige el espejo más rápido disponible, descarga en fragmentos paralelos y cambia de fuente si falla. Actualizar no borra el entorno, las apps instaladas ni las instantáneas.

La versión portable admite **actualizaciones incrementales**: en cada versión se publica además un «manifiesto de código» y un paquete pequeño que solo contiene el código del programa (unos pocos MB; el paquete completo ronda los 100 MB). Si la versión de la base Electron no cambió, la actualización solo descarga ese paquete pequeño, verifica cada archivo y reemplaza el código en segundos. Si cambió la base, falta el manifiesto o falla cualquier verificación, se descarga automáticamente el paquete completo; la actualización nunca deja el programa roto. La versión de Microsoft Store se actualiza desde la propia tienda.

> Nota: solo las instalaciones portables actualizadas desde GitHub usan el modo incremental. Las instaladas desde Microsoft Store siguen el canal de la tienda. El modo incremental no afecta las apps instaladas, los datos de Android, el entorno ni las instantáneas.

---

## 4. Tres conceptos clave para entender los errores

La mayoría de los problemas «raros» tiene su origen en una de estas tres cosas. Con un minuto de lectura, el diagnóstico posterior será mucho más fácil.

### 4.1 Entorno de ejecución / imagen del sistema

Apknative no simula un «Android vacío»: carga una **imagen completa de Android 14** como base.
La versión actual usa **una sola imagen universal** (Google Play x86_64); las apps x86 y ARM corren sobre ella, sin la separación antigua entre «imagen AOSP / imagen de compatibilidad».

- Si la imagen falta, está dañada o es incompatible con datos de usuario antiguos → el inicio falla, se queda en el arranque o reinicia en bucle.
- Los datos de usuario (`/data`) son una capa diferencial; la imagen del sistema se comparte en todo el equipo.

### 4.2 Aceleración por hardware

Para que el emulador vaya rápido hace falta aceleración de virtualización por CPU. En Windows solo hay dos caminos:

| Método | Qué es | Quién necesita permisos de administrador | ¿Hay que reiniciar al terminar? |
|---|---|---|---|
| **WHPX** | Función integrada de Windows «Plataforma de hipervisor de Windows» (HypervisorPlatform) | Al activar la función | Sí |
| **AEHD** | Controlador de kernel de Google | Al instalar el controlador | No |

**También funciona sin aceleración** (emulación por software TCG), pero el inicio tarda varios minutos y la imagen pierde cuadros: eso es «lento», no «fallo de inicio». Apknative vuelve atrás automáticamente y reintenta hasta con 4 combinaciones de parámetros (backend de renderizado → método de aceleración → memoria/arranque en frío).

> No confundas **VirtualMachinePlatform** (la que usa WSL2) con el interruptor de aceleración. El emulador necesita **HypervisorPlatform**. Si solo activas la primera, `emulator -accel-check` seguirá diciendo que no está disponible.

### 4.3 Capa de traducción ARM

La mayoría de las apps Android solo ofrecen **bibliotecas ARM nativas** (arm64-v8a / armeabi-v7a), mientras que la imagen del sistema es **x86_64**: hace falta una «capa de traducción» que convierta las instrucciones ARM para la CPU x86. La imagen universal actual incluye la nueva capa `ndk_translation`, así que instalar apps ARM normalmente no requiere ninguna configuración.

- La primera vez que aparece una app ARM, si los componentes de traducción aún no están listos, Apknative completa la imagen de compatibilidad y reinicia el entorno para reintentar (ver 6.3).
- Las imágenes antiguas (API 30) tienen problemas de compatibilidad con la capa nueva (por ejemplo, apps que provocan `DoBadTrampoline` SIGABRT); la imagen de Android 14 ya lo corrige.

---

## 5. Primer paso ante un problema: revisión y detección automática

Antes de buscar en este manual, deja que la aplicación revise el equipo: la mayoría de los problemas se pueden corregir automáticamente.

### 5.1 Revisión del equipo · configuración automática

Ubicación: Configuración → Diagnóstico y reparación → **Iniciar revisión del sistema**

- Qué revisa: si la virtualización de la CPU (VT-x/SVM) está activa, si Hyper-V / la Plataforma de hipervisor está disponible, GPU/VRAM/controlador, memoria, versión del sistema, `emulator -accel-check` y el controlador AEHD.
- Al hacer clic en «**Aplicar configuración recomendada**» se escriben valores seguros: memoria / núcleos / resolución de renderizado / calidad / emulación por software forzada cuando no hay aceleración. El resultado se guarda como un perfil del equipo y se aplica automáticamente en adelante.
- Resultados por nivel: `ok` (correcto) / `warn` (funciona, pero conviene optimizar) / `bad` (no arranca sin resolverlo). Cada uno tiene color y explicación.

Solo hay dos cosas que debes hacer tú:
- **Virtualización en la BIOS**: reinicia, entra en la BIOS → activa Intel VT-x / AMD SVM → Enabled (la aplicación no puede hacerlo por ti).
- **Funciones de Windows / controlador de aceleración**: ver 6.1.

### 5.2 Detección automática (depuración automática)

Ubicación: Configuración → Diagnóstico y reparación → «Verificación automática · Diagnóstico inteligente»

Cada 10 minutos revisa el equipo en segundo plano y agrupa los problemas por categorías; cada uno tiene una acción de **un clic** (reiniciar el entorno, limpiar bloqueos, cerrar procesos huérfanos, invalidar instantáneas, liberar disco, restablecer la red de Android…). Después de reparar, vuelve a comprobar:

| Categoría | Problemas que cubre |
|---|---|
| Entorno de ejecución | Causa real del último fallo de inicio, arranque bloqueado, archivos de bloqueo residuales, procesos del emulador huérfanos, instantánea vacía, falta de aceleración por hardware |
| Conexión de dispositivos | adb no autorizado, offline, el entorno está activo pero adb no ve el dispositivo |
| Almacenamiento | Espacio libre, partición de datos configurada distinta de la real, carpeta compartida sin permisos de escritura |
| Configuración | Orientación de pantalla en conflicto con el panel físico, pantalla completa automática que no funciona en ventana independiente |
| Red/Registros | Android sin red, fuentes de descarga inaccesibles, errores en los registros recientes |

> Dos principios: si una comprobación falla, no se trata como problema (si no se puede obtener el estado, se informa «no se sabe», nunca se inventa); un mismo problema antiguo no se repite.

### 5.3 Exportar el informe de diagnóstico

Ubicación: Configuración → Diagnóstico y reparación → **Exportar informe de diagnóstico** (o el botón con el mismo nombre en la página de integración con el sistema)

El informe es texto plano e incluye la configuración del equipo, los parámetros de inicio elegidos automáticamente, los registros y las conclusiones del diagnóstico. Adjúntalo cuando reportes un problema: acelera mucho la localización.

### 5.4 Manual integrado y tutoriales automáticos

Este manual está **integrado en la aplicación**: se abre desde el botón «?» de la barra de título o desde Configuración → Acerca de → «Abrir manual de uso». Se puede buscar, desplazar e imprimir / guardar como PDF. Al abrirlo, se posiciona automáticamente en la sección relacionada con el fallo actual.

La detección y la reparación automáticas también te acercan el tutorial:

- Cuando la detección automática encuentra un problema, el elemento tiene un botón «Tutorial» a la derecha que abre la sección correspondiente;
- Si falla la reparación automática de aceleración por hardware, instalación, capa ARM, autorización de adb, sonido, etc., **se abre el tutorial correspondiente** sin que tengas que buscarlo aquí;
- Un mismo tutorial solo se abre automáticamente una vez por ejecución, para no interrumpirte una y otra vez.

> Apertura manual: botón `?` de la barra de título. Si quieres desactivar temporalmente las ventanas automáticas, desactiva las notificaciones en la configuración de detección automática; el tutorial seguirá disponible en el botón «Tutorial» de cada problema.

---

## 6. Soluciones a problemas comunes

### 6.1 Aviso de «aceleración por hardware no habilitada» / el inicio es muy lento

**Síntomas**: la configuración o el diagnóstico indican «no hay aceleración por hardware» o «aceleración por hardware no disponible»; el inicio tarda varios minutos y la imagen pierde cuadros.

**Primero aclara**: normalmente es «lento», no «no abre». Apknative ya vuelve a la emulación por software. Solo necesitas activar la aceleración si quieres fluidez.

**Según la versión:**

- **Instalador / portable**: Configuración → Diagnóstico y reparación → Revisión del equipo → busca «Aceleración por hardware no habilitada» → haz clic en **Reparar**. Aparecerá un aviso de UAC y se activará WHPX; si no se puede activar (el sistema no lo admite o respondes que no), se instalará el controlador AEHD.
- **Versión de Microsoft Store (MSIX)**: las apps de la tienda **no pueden elevar permisos por sí mismas**; al hacer clic en «Reparar» se abre el cuadro «Activar o desactivar características de Windows»:
  1. Marca **«Plataforma de hipervisor de Windows» (HypervisorPlatform)**;
  2. Acepta y **reinicia el equipo** una vez.

  También puedes usar **PowerShell como administrador**:

```powershell
dism /online /enable-feature /featurename:HypervisorPlatform /all /norestart
dism /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
```

> Dos trampas: ① no actives solo VirtualMachinePlatform, esa no es la aceleración que necesita el emulador; ② si VT-x/SVM no está activo en la BIOS, actívalo primero según 5.1; de lo contrario, activar la función de Windows no servirá.
> Si el controlador de la GPU tiene más de 3 años, actualízalo desde el sitio del fabricante; Apknative no instala controladores automáticamente (instalar uno equivocado es peor). Algunas GPU antiguas o integradas necesitan un parche de compatibilidad: Configuración → Diagnóstico y reparación → Controladores · parches de compatibilidad.

---

### 6.2 Error de instalación (INSTALL_FAILED_*)

**Síntomas**: al instalar una app aparece un error que suele empezar por «Error de instalación:» y termina con un código `INSTALL_*`.

Apknative traduce al español el error original en inglés. Consulta la tabla:

| Código de error | Significado | Qué hacer |
|---|---|---|
| `INSTALL_FAILED_NO_MATCHING_ABIS` | La app solo incluye bibliotecas ARM y la imagen actual no tiene la capa de traducción ARM | **Normalmente automático**: Apknative cambia a la imagen de compatibilidad y reintenta. Ver [6.3](#63-la-imagen-del-sistema-no-tiene-la-capa-de-traduccion-arm-las-apps-arm-no-se-instalan-o-se-cierran) |
| `INSTALL_FAILED_OLDER_SDK` | La app exige una versión de Android más reciente | Hace falta una imagen más nueva; la actual es Android 14 (API 34), así que rara vez ocurre |
| `INSTALL_PARSE_FAILED_NO_CERTIFICATES` | El APK no tiene una firma válida | El APK está dañado o no es un paquete oficial; consigue de nuevo el instalador |
| `INSTALL_PARSE_FAILED_INCONSISTENT_CERTIFICATES` / `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | La firma no coincide con la versión instalada | Desinstala la versión anterior y vuelve a instalar |
| `INSTALL_FAILED_VERSION_DOWNGRADE` | Ya hay una versión más nueva instalada | No se puede sobrescribir con una versión menor; instala una más nueva o desinstala primero |
| `INSTALL_FAILED_INSUFFICIENT_STORAGE` | No hay espacio suficiente en el disco del entorno | Libera espacio o mueve la carpeta de datos del entorno a una unidad con espacio (Configuración → Integración con el sistema) |
| `INSTALL_FAILED_INVALID_APK` | APK dañado o incompleto | Puede que la descarga no haya terminado; vuelve a descargarlo |
| `INSTALL_FAILED_INVALID_URI` | La ruta del APK contiene caracteres especiales o chinos | Mueve el APK a una ruta solo con caracteres ASCII y vuelve a instalar |
| `INSTALL_FAILED_ALREADY_EXISTS` | Ya existe una app con el mismo nombre y otra firma | Desinstala primero |
| `INSTALL_FAILED_DEPRECATED_SDK_VERSION` | La app apunta a un Android muy antiguo | **Automático**: Apknative reintenta con el parámetro oficial de omisión |
| `INSTALL_FAILED_TEST_ONLY` | Paquete solo para pruebas | **Automático**: añade el parámetro de paquete de prueba y reintenta |
| `INSTALL_FAILED_MISSING_SHARED_LIBRARY` | Falta una función del dispositivo o una biblioteca del fabricante | La app depende de un entorno de fabricante que el emulador no puede ofrecer |
| `INSTALL_FAILED_USER_RESTRICTION` | El sistema restringe la instalación | Reinicia el entorno y vuelve a intentarlo |
| `INSTALL_FAILED_CONFLICTING_PROVIDER` | Conflicto de ContentProvider con una app existente | Desinstala la app en conflicto |
| `INSTALL_FAILED_INTERNAL_ERROR` | Error interno del sistema (suele ser falta de espacio o un arranque incompleto) | Reinicia el entorno, espera a que termine el arranque y reintenta |

> Si el error original en inglés no aparece en esta tabla, exporta el informe de diagnóstico según 5.3 y envíalo como comentario.

---

### 6.3 La imagen del sistema no tiene la capa de traducción ARM / las apps ARM no se instalan o se cierran

**Síntomas**: al instalar aparece `INSTALL_FAILED_NO_MATCHING_ABIS` con un texto que indica que la app solo trae bibliotecas ARM nativas y que la imagen actual no tiene la capa de traducción ARM; o la app se instala pero se cierra al abrir y en el registro aparecen `DoBadTrampoline`, `libndk_translation`, `UnsatisfiedLinkError` o `...so not found`.

**Principio**: la versión actual usa **una sola imagen universal de Android 14** que admite x86 y ARM, con la capa de traducción incluida. Las versiones antiguas había que cambiar de imagen a mano; el interruptor «Imagen de compatibilidad genérica (gestionada automáticamente)» ahora **solo existe por compatibilidad con configuraciones antiguas y normalmente no hay que tocarlo**.

**Qué hace Apknative automáticamente:**

1. Si al instalar aparece `NO_MATCHING_ABIS`, cambia a la imagen de compatibilidad → reinicia el entorno → vuelve a cargar las apps instaladas desde la copia local del APK → reinstala (en el registro verás que está cambiando a la imagen de compatibilidad y reiniciando el entorno).
2. Si la app se cierra al abrir y el registro apunta claramente a la capa de traducción ARM (por ejemplo, `DoBadTrampoline`), cambia automáticamente a la imagen de compatibilidad de Android 14 y reintenta (en el registro verás que detectó el fallo de la capa ARM y está cambiando de imagen).

**Lo que debes hacer:**

- **Ten paciencia**: cambiar de imagen reinicia el entorno; tarda entre 40 segundos y 1 minuto, y durante ese tiempo puede aparecer una ventana de aviso.
- **Confirma que la imagen está lista**: Configuración → General y instalación → Entorno de ejecución, revisa el estado de «Imagen de compatibilidad genérica (gestionada automáticamente)». Si aparece como no descargada, pulsa «Descargar imagen de compatibilidad» (unos 1.5 GB) y, al terminar, **reinicia el entorno**.
- **Sigue cerrándose**: algunas apps incluyen comprobaciones antiemulación más profundas (verifican sensores reales, banda base, etc.) y no pueden ejecutarse en un emulador; en ese caso la app muestra una explicación y es una limitación, no un fallo.

**¿Ves «Error de instalación» en rojo pero el texto dice que se reintentará tras cambiar a la imagen de compatibilidad?**

Es un error de visualización de versiones anteriores: el archivo de imagen estaba en el disco, pero se reutilizaba un entorno antiguo sin la capa de traducción, se omitía el reintento y se informaba del fallo, mientras el texto seguía diciendo que se estaba reintentando. **No estabas usando el código más reciente; actualiza a la compilación actual de v1.0.1** (la versión de este manual ya lo corrige: antes de instalar se comprueba la capacidad real de traducción del entorno, no solo si existe el archivo de imagen; `NO_MATCHING_ABIS` siempre activa el cambio de imagen, el reinicio y la limpieza de instantáneas antiguas antes de reinstalar; si vuelve a fallar, lo informa con sinceridad y ya no dice que está reintentando). Después de actualizar, instala otra vez.

> Prueba real: Hongguo Free Short Drama (`com.phoenix.read`, solo arm64-v8a) se instala, entra en el feed de recomendaciones y reproduce video con la imagen de Android 14 y la capa de traducción nueva. El entorno actual tiene `ro.product.cpu.abilist` = `x86_64,arm64-v8a`, así que la capa de traducción está activa.

---

### 6.4 adb no autorizado (permitir depuración USB)

**Síntomas**: el diagnóstico indica «adb no autorizado» o «autorización de depuración de Android incompleta», `adb devices` muestra `unauthorized` y la app no arranca.

**Procedimiento correcto (en orden):**

1. Busca en pantalla una ventana del emulador con el diálogo **«¿Permitir depuración USB?»**: ve a esa ventana, pulsa **Permitir** y marca **«Permitir siempre desde este equipo»**; después no volverá a preguntar.
2. Si la ventana no responde o no aparece: Configuración → Entorno de ejecución → **Restablecer datos de Android / Borrar datos de Android** y reintenta (se borran las apps instaladas; los archivos APK se conservan y se reinstalan automáticamente, sin afectar al sistema).

> ⚠️ **No borres `%USERPROFILE%\.android\adbkey`**. En pruebas, eso produce el efecto contrario: Android solo escribe la clave pública nueva cuando el archivo `adb_keys` no existe; si cambias la clave privada, la clave pública antigua guardada en el sistema sigue vigente, no coinciden y la autorización nunca se completa.

> Para revisar desde la línea de comandos: el servidor adb de Apknative usa el **puerto dedicado 5044** (completamente separado de tu 5037):

```powershell
$env:ANDROID_ADB_SERVER_PORT = 5044
adb devices    # deberías ver emulator-5554
```

> No ejecutes `adb connect` manualmente al puerto 5555: la imagen de Play mostrará «Permitir depuración USB» encima de la app y parecerá que el programa está roto.

---

### 6.5 El icono no hace nada / el inicio se queda girando / aparece una ventana con botón de rotación

Estos problemas casi siempre apuntan al **punto de entrada o a la toma de control de la ventana**. Revisa en este orden.

**① Confirma que usas el programa nuevo**

- Mira el inicio del registro `%APPDATA%\apknative\logs\app.log`: debe decir `start v1.0.1`. Si muestra `v0.5.x`, los iconos del escritorio o del menú Inicio apuntan a la carpeta antigua.
- Las versiones antiguas (0.5.x) no incluyen el entorno y usan la ventana integrada por defecto → «muy lento + ventana contenedora con botón de rotación». Cambia a v1.0.1 y apunta los accesos directos al `Apknative.exe` nuevo.

**② Ten expectativas realistas sobre el tiempo de arranque**

Un arranque en frío de 23 a 48 segundos y un reinicio por cambio de orientación de unos 50 segundos están dentro de lo normal. Durante ese tiempo, el icono parece «no hacer nada», pero el arranque ocurre en segundo plano. **No hagas clic varias veces**: varios clics hacen que la segunda instancia tome el control del emulador y que la primera, al salir, pueda cerrarlo y provocar el fallo (las versiones actuales incluyen la protección `owner.pid`, pero la espera en cola sigue pareciendo que no responde). Haz clic una vez y espera.

**③ La ventana nativa no toma el control → vuelve a la ventana integrada con botón de rotación**

Si en el registro aparecen `attach failed` o `emu:0`, el proxy de ventanas no encontró la ventana del emulador y el programa volvió al modo integrado (la ventana contenedora con barra de título y botón de rotación).
- Es fácil que ocurra al iniciar desde una unión de directorios o una ruta no estándar; las versiones actuales resuelven la ruta real antes de comparar. Si sigue pasando, adjunta el registro al reportar.

**④ Restablecer los datos de Android (último recurso)**

Configuración → General y instalación → **Restablecer datos de Android** (pide una segunda confirmación). Borra las apps y los datos instalados, pero conserva el sistema; la lista de apps se mantiene y al abrirlas se reinstalan. Sirve para daños en la partición de datos y para los casos en que `/data` no se monta y la app no abre.

**⑤ Comprueba que la partición de datos tiene el tamaño real**

Si el registro muestra `resize2fs 失败` o `扩容 userdata 失败`, o el inicio falla siempre con un mensaje de tiempo de espera, puede que el archivo de datos tenga 16 GB pero el sistema de archivos solo 64 MB. Eso ocurre tras un cierre forzado: el sistema de archivos queda marcado con error y `resize2fs` se niega a trabajar.

Desde 1.0.1 Apknative lo repara solo: ejecuta `e2fsck`, reintenta la ampliación, verifica el tamaño real y, si la partición es demasiado pequeña para arrancar, la reconstruye. Para comprobarlo a mano, en una consola con el entorno parado:

```
adb shell df -h /data
```

Debe mostrar un tamaño parecido al configurado en Configuración → Rendimiento y recursos → Partición de datos de Android. Si sigue en 64 MB, exporta el informe de diagnóstico (5.3) y adjunta las últimas líneas de `%APPDATA%\apknative\logs\emulator.log`.

---

### 6.6 Tabla rápida de otros problemas de inicio

La mayoría de estos errores del entorno **ya se manejan automáticamente**; la tabla explica qué hace Apknative y qué más puedes hacer. Si la reparación automática no funciona, exporta el informe de diagnóstico según 5.3.

| Título del diagnóstico | Manejo automático | Qué más puedes hacer |
|---|---|---|
| Aceleración por hardware no disponible | Vuelve a la emulación por software | Activa la aceleración según 6.1 |
| Error de asignación de memoria | Reduce memoria y núcleos | Cierra programas que consumen memoria |
| Puerto del emulador ocupado | Cambia a un puerto libre | Cierra otros emuladores (Nox/MuMu/BlueStacks) o reinicia |
| Archivo de bloqueo residual / «Running multiple emulators with the same AVD» | Limpia el bloqueo del AVD y reintenta | Confirma que ningún otro emulador use el mismo entorno |
| Imagen del sistema ausente, dañada o incompatible con datos antiguos | Arranca con datos de usuario limpios | Configuración → Entorno de ejecución: borra la imagen y vuelve a descargarla |
| Instantánea de inicio rápido dañada | Descarta la instantánea y arranca en frío | Se reconstruye al salir correctamente; o desactiva las instantáneas |
| Componentes del entorno eliminados / falta la biblioteca VC++ | — | Añade Apknative a la lista blanca del antivirus y vuelve a descomprimir; instala Microsoft VC++ 2015-2022 |
| Espacio en disco insuficiente | — | Mueve la carpeta del entorno a una unidad con espacio; desactiva instantáneas o reduce la partición de datos |
| Ruta con caracteres especiales o chinos | Usa una ruta corta automáticamente | Mueve Apknative a una carpeta solo con caracteres ASCII (por ejemplo, `C:\Apknative`) |
| CPU sin instrucciones AVX/SSE4 | — | Suele ser solo una advertencia y puede arrancar; si no, usa un equipo con VT-x/AVX o un motor anterior |
| El entorno actual no acepta ese modo de GPU | Vuelve a elegir un modo de GPU compatible con la versión del motor | — |
| GPU / error desconocido | Reintenta con varias combinaciones de parámetros | Actualiza el controlador de la GPU; escribe un parche de compatibilidad; si sigue igual, exporta el informe de diagnóstico |

**El icono del escritorio muestra el icono de Apknative / un icono en blanco**: Configuración → Integración con el sistema → **Reconstruir accesos directos** (reescribe los accesos del escritorio y del menú Inicio según la lista actual de apps, y corrige también los iconos y la identidad en la barra de tareas). Si moviste un acceso directo y su ruta dejó de ser válida, también hay que reconstruirlo.

---

### 6.7 La aplicación se queda sin sonido / el volumen es muy bajo

**Síntomas**: los videos o los avisos de una app Android no suenan; o el resto de programas de Windows suena, pero las apps dentro de Apknative no.

**Primero distingue**: si el sistema completo tampoco tiene sonido, resuelve primero el audio de Windows; solo si las apps dentro de Apknative no suenan, sigue estos pasos.

1. **Volumen y dispositivo de salida de Windows**: haz clic en el icono de volumen de la barra de tareas, confirma que no está silenciado, que el volumen no es 0 y que la salida es la que estás usando (audífonos o bocinas). Abre el «Mezclador de volumen» y revisa que la línea de Apknative / el entorno de Android no esté silenciada o en 0.
2. **Volumen dentro de la app**: algunas apps ponen el volumen de medios en 0 la primera vez; súbelo en la configuración de la propia app o con las teclas de volumen de Android. Bilibili, Douyin y similares también pueden tener desactivado el sonido de reproducción automática dentro de la app.
3. **Interruptor de sonido de Apknative**: Configuración → Rendimiento y recursos → **Sonido de Android** debe estar marcado. La detección automática revisa esta opción; si la encuentra desactivada, la muestra en Configuración → Diagnóstico y reparación y puedes pulsar «Resolver» para activarla. **Debes reiniciar el entorno de Android una vez después de cambiarla** (si el sonido y el micrófono están apagados, se inicia con `-no-audio`; cambiarlo en caliente no hace que suene de inmediato).
4. **Servicio de audio de Windows**: pulsa `Win+R`, escribe `services.msc` y busca **Windows Audio**; confirma que está «En ejecución» y que el tipo de inicio es «Automático». Si está deshabilitado, inícialo con clic derecho. La detección automática también lo encuentra y avisa. En PowerShell como administrador puedes ejecutar `net start Audiosrv`.
5. **Audífonos Bluetooth / varias salidas**: al cambiar a audífonos Bluetooth, Windows a veces no mueve los programas que ya estaban en ejecución. Desconecta y vuelve a conectar los audífonos, o reinicia el entorno de Android una vez.
6. **Sigue sin sonido**: exporta el informe desde Configuración → Diagnóstico y reparación → Exportar informe de diagnóstico y envíalo como comentario; el informe incluye el estado del interruptor de sonido y del servicio de audio, lo que permite saber si el problema es de configuración, del servicio del sistema o de la propia app.

> Si la reparación automática falla, la aplicación abre esta sección. Si desactivaste los avisos de detección automática, también puedes entrar manualmente desde el botón «Tutorial» del problema o desde el botón `?` de la barra de título.

---

### 6.8 La versión de Microsoft Store no inicia / 0xC0000135 (error al cargar DLL)

**Síntomas**: al abrir una app se queda girando o se cierra, y el informe de diagnóstico muestra el código de salida `0xC0000135` (decimal `3221225781`). Es más frecuente en la **versión instalada desde Microsoft Store**.

**Primero corrige una interpretación errónea frecuente**: `0xC0000135` solo indica que «un DLL no se pudo cargar»; **no significa** que falte la biblioteca VC++ ni que el antivirus haya eliminado un archivo. El mismo código puede tener tres causas; no reinstales una y otra vez pensando solo en la primera:

1. **Límite de rutas de la versión de Microsoft Store (MSIX)**: se instala en la carpeta de solo lectura `C:\Program Files\WindowsApps\...`. Cuando el entorno de Android inicia subprocesos como `qemu` desde esa carpeta, el subproceso busca DLL por ruta relativa y la redirección de rutas o el aislamiento del contenedor puede interrumpirlo; si no encuentra la dependencia, sale con `0xC0000135`. Es propio de la versión de Store y no se resuelve reinstalando VC++.
2. **Falta real de la biblioteca VC++**: el entorno de Android (Qt6 / qemu) depende de Microsoft VC++ 2015-2022 (x64). Si Configuración → Diagnóstico y reparación indica «Falta la biblioteca VC++ (x64)», significa que **comprobó que el archivo DLL no existe**; puedes pulsar «Resolver» para instalarla con un clic.
3. **El antivirus puso en cuarentena archivos del entorno**: si un DLL de la carpeta del entorno se aísla o se elimina, también aparece este código. Añade la carpeta de instalación de Apknative y la carpeta de datos del entorno a la lista blanca del antivirus y vuelve a instalar.

**Revisa en este orden:**

1. **Comprueba si realmente falta VC++**: si la configuración muestra «Falta la biblioteca VC++ (x64)», usa la reparación con un clic. Reinicia el equipo y prueba. **No** reinstales solo porque el código sea `0xC0000135`: primero confirma que ese aviso aparece.
2. **No hay aviso de VC++ y aun así falla → probablemente sea el problema de rutas de Store**: es la causa más probable ahora. Prueba en orden:
   - Cierra Apknative por completo (icono de la bandeja → Salir) y vuelve a abrirlo;
   - Revisa el «Acceso controlado a carpetas / Protección contra ransomware» del antivirus, añade Apknative a la lista blanca y reinicia;
   - Si sigue igual, usa la **versión portable** (`Apknative-win64-portable` de Releases en GitHub) en una carpeta solo con caracteres ASCII (por ejemplo, `C:\Apknative`): la portable no se instala en WindowsApps y evita esta limitación.
3. **Obtener el nombre exacto del DLL que falla** (avanzado): lo más útil al reportar es decir qué DLL falta. En el Visor de eventos → Registros de Windows → Aplicación, busca el `Application Error` de Apknative / emulator y revisa el campo `FaultingModuleName`; o adjunta el informe exportado desde Configuración → Diagnóstico y reparación → Exportar informe de diagnóstico.
4. **Si adb también falla**: si el registro de eventos muestra además `adb.exe` con `0xC0000409`, es un problema independiente (conexión de dispositivos), no la causa directa de la salida de emulator. Resuelve primero el inicio con los pasos 1–3 y menciona el problema de adb por separado al reportar.

> Esta sección se abre automáticamente: cuando un fallo de inicio o de reparación se clasifica como problema de DLL, la aplicación viene directamente aquí. También puedes entrar cuando quieras desde el botón «Tutorial» de la detección automática o desde el botón `?` de la barra de título.

---

### 6.9 La aplicación no puede usar el micrófono / no se puede llamar ni grabar

**Síntomas**: los mensajes de voz, las llamadas, las grabaciones o el reconocimiento de voz de una app no funcionan y aparece «no hay micrófono / dispositivo de grabación no disponible».

1. **Interruptor de micrófono de Apknative**: Configuración → Rendimiento y recursos → **Entrada de micrófono** debe estar marcado. Viene activado; si se desactiva, la detección automática muestra «La entrada de micrófono está desactivada en la configuración» en Configuración → Diagnóstico y reparación; pulsa «Resolver» para activarla y reiniciar el entorno. **Debes reiniciar el entorno de Android una vez** (el interruptor decide si el emulador expone un dispositivo de grabación a Android).
2. **Permisos de micrófono de Windows**: `Configuración → Privacidad y seguridad → Micrófono`; confirma que «Permitir que las aplicaciones accedan al micrófono» y «Permitir que las aplicaciones de escritorio accedan al micrófono» están activados. Android corre como app de escritorio; si esto está apagado, el sistema no le entrega el micrófono.
3. **Confirma que Windows puede grabar**: usa la «Grabadora de voz» del sistema para una prueba; verifica que el micrófono y el dispositivo de entrada (micrófono de audífonos / de cámara / independiente) funcionen y no estén silenciados.
4. **Elige bien la entrada**: si tienes varios micrófonos, en Configuración de sonido → Entrada de Windows marca el que quieres usar como predeterminado; el emulador usa la entrada predeterminada del sistema.
5. **Relación entre sonido y micrófono**: solo cuando **ambos** («Sonido de Android» y «Entrada de micrófono») están apagados, el emulador desactiva por completo el subsistema de audio para ahorrar CPU; con uno encendido, el otro funciona.

> Cuando el micrófono está apagado, la app solo «no encuentra un dispositivo de grabación» y no muestra un error claro. La detección automática se encarga de avisarte; también puedes entrar manualmente a esta sección desde el botón `?` de la barra de título.

---

### 6.10 Renderizado con GPU dedicada o integrada (preferencia de gráficos)

**Síntomas**: el equipo tiene una GPU dedicada, pero la imagen de la app se traba y pierde cuadros; o la laptop se calienta y consume mucho, y quieres usar la GPU integrada para ahorrar batería.

La imagen de Android de Apknative usa `-gpu host` para renderizar por hardware y llamar a la GPU real del equipo. La versión actual hace que todas las GPU (NVIDIA / AMD / Intel) prefieran host por defecto, en lugar de degradar AMD/Intel a renderizado por software como hacían versiones anteriores, lo que equivalía a renunciar a la GPU. Si host falla en este equipo, se degrada automáticamente al backend de software y el uso continúa.

**Elegir qué GPU usar**: cuando el equipo tiene GPU dedicada e integrada, Windows a veces asigna el emulador a la integrada. Configuración → Rendimiento y recursos → **Preferencia de GPU** permite indicarlo:

| Opción | Cuándo usarla |
|---|---|
| Predeterminado del sistema (recomendado) | Windows elige según energía y carga; es la opción más sencilla para la mayoría |
| GPU dedicada | Juegos, video, alta tasa de cuadros; consume más energía y calienta más |
| GPU integrada | Apps ligeras, segundo plano, laptops con batería; algo menos de rendimiento |

- Se aplica al proceso del emulador mediante la «Preferencia de rendimiento gráfico» de Windows (UserGpuPreferences); **solo funciona en Windows 10 1803 o posterior**; en sistemas antiguos se ignora sin afectar el inicio.
- Se aplica en el **siguiente inicio del entorno de Android**; la página de configuración muestra si ya está activo.
- En controladores AMD antiguos, host puede fallar de vez en cuando: actualiza el controlador de la GPU; si sigue, activa el parche de ejemplo swangle para GPU integrada AMD en Configuración → Diagnóstico y reparación → Controladores · parches de compatibilidad, para fijar el renderizado a un backend más estable.

### 6.11 Idioma de la interfaz

La interfaz de Apknative está disponible en **ocho idiomas: chino simplificado, inglés, ruso, vietnamita, español, portugués, japonés y coreano**, además de «Seguir el sistema».

- **Primera apertura**: en una instalación nueva aparece un selector de idioma con **Español** preseleccionado; se aplica al instante. Si actualizas desde una versión anterior, no aparece y el idioma se mantiene.
- **Cambiar cuando quieras**: Configuración → General y instalación → **Idioma de la interfaz**; al elegir, toda la interfaz se traduce al momento, sin reiniciar ni interrumpir la app en ejecución.
- **Seguir el sistema**: elige según el idioma de Windows; si no lo reconoce, usa español.
- El idioma de la interfaz solo afecta las ventanas, la configuración y los avisos de Apknative; **el idioma del sistema Android** es otra cosa y se ajusta en Configuración → Runtime y entorno → Idioma del sistema. El manual integrado sigue el idioma de la interfaz: español, inglés o chino.

### 6.12 Usar una imagen del sistema descargada por tu cuenta

La imagen predeterminada la prepara Apknative automáticamente. Si ya descargaste una imagen de Android por tu cuenta (por ejemplo, desde el canal oficial o copiada de otro emulador), puedes indicarle a Apknative que la use y evitar la descarga:

1. Prepara una carpeta con **`system.img`** y **`kernel-ranchu`** (o `kernel`). La carpeta `system-images\android-XX\tag\abi\` del Android SDK tiene esta estructura; puedes apuntar directamente a ella.
2. Configuración → Rendimiento y recursos → **Directorio de imagen del sistema personalizado**: pulsa «Elegir carpeta» y selecciona la carpeta, o escribe la ruta manualmente.
3. Al guardar, se usa esta imagen primero; se aplica en el siguiente inicio del entorno de Android. La página de configuración indica si la carpeta es válida (si faltan archivos, lo explica en rojo).
4. Borra el campo para volver a la imagen integrada.

> Nota: la imagen personalizada debe ser compatible con la arquitectura x86_64; cambiar de imagen equivale a cambiar de sistema, así que las apps y los datos guardados pueden ser incompatibles y el primer inicio reconstruye los datos automáticamente (las apps hay que reinstalarlas).

### 6.13 Root con Magisk (experimental)

Si necesitas root o `su` para depurar (capturar certificados HTTPS del sistema, Frida, analizar el runtime), puedes usar Magisk. El emulador de Android no tiene un `boot.img` que se pueda flashear con fastboot como un teléfono real, así que Apknative usa el método de **parchear el ramdisk**:

1. **Prepara la imagen parcheada**: en cualquier dispositivo Android, usa la app de Magisk para parchear el `ramdisk.img` (Magisk → Instalar → Parchear un archivo, elige `ramdisk.img`) y exporta el archivo resultante. Apknative **no descarga ni modifica** ningún archivo de Magisk; debes prepararlo tú.
2. **Configúralo**: Configuración → Laboratorio → activa **Root con Magisk** y selecciona el `ramdisk.img` parcheado en «ramdisk.img parcheado con Magisk». La página indica si el formato del archivo es válido.
3. **Aplícalo**: guarda y **reinicia por completo el entorno de Android** (o cierra y vuelve a abrir Apknative). La primera carga del nuevo ramdisk hará un arranque en frío y descartará la instantánea anterior; es normal, y evita que un estado de memoria antiguo entre en conflicto con el nuevo ramdisk.
4. **Comprueba**: pulsa «Comprobar el estado de root»; mostrará la versión de Magisk o si `su` está disponible.

> Aviso: el root conlleva riesgos de seguridad y compatibilidad; algunas apps (banca, juegos con anticheat) pueden negarse a ejecutarse. Úsalo solo para desarrollo y depuración. Si algo falla, desactiva el interruptor y borra la ruta del ramdisk para volver al modo normal. Esta función es experimental: haz copia de seguridad de tus datos importantes.

### 6.14 Migración del directorio de datos y particiones de hasta 1 TB

**Migrar el directorio de datos con un clic.** Antes, cambiar el «directorio del entorno» a D: dejaba `settings.json`, la lista de apps, los APK y los iconos en C:, que seguía llenándose. Ahora se puede trasladar todo:

1. Configuración → Archivos y carpetas → **Directorio general de datos de la aplicación**, pulsa «Examinar» y elige un directorio nuevo (por ejemplo, `D:\ApknativeData`).
2. Pulsa «Migrar a este directorio» y confirma: Apknative copiará **todos los datos de una vez** al nuevo directorio.
3. **Cierra por completo y vuelve a abrir Apknative** para que se aplique. El directorio anterior se conserva como copia de seguridad; cuando compruebes que todo funciona, puedes borrarlo manualmente para liberar espacio en C:.

> La migración copia, no mueve: si falla a medias no se pierden datos. Si el directorio de destino ya contiene datos de Apknative, se rechaza para no sobrescribirlos; elige primero una carpeta vacía.

> **¿Y si el disco del directorio de datos no está conectado?** Si lo pusiste en un disco extraíble o en una unidad de red y arrancas sin él, Apknative lo explica con un aviso: sigue usando temporalmente el directorio predeterminado y te indica dónde están los datos originales. Estos no se han borrado; vuelve a conectar el disco y reinicia. Mientras tanto, no reinstales apps en el directorio temporal o acabarás con dos copias de los datos.

**Particiones de datos de hasta 1 TB.** La partición de datos de Android admite ahora **256, 512 y 1024 GB (1 TB)**; antes el máximo era 128 GB. Es una imagen dispersa: crece según lo que se escriba, así que elegir 1024 GB no ocupa 1 TB de inmediato. Aun así, se respeta el límite de espacio libre del disco (no se permite llenarlo por completo).

- La ampliación se hace **en el sitio** y conserva las apps instaladas y las partidas: Configuración → Rendimiento y recursos → Partición de datos de Android → «Ampliar ahora».
- Si usas el inicio rápido con disco diferencial, la ampliación en el sitio no puede aplicarse; en ese caso hay que «Restablecer datos de Android» y reconstruir con la nueva capacidad (se borran las apps instaladas).
- Desde 1.0.1, si la partición se queda atascada en 64 MB por un cierre forzado, Apknative ejecuta `e2fsck`, reintenta la ampliación, verifica el tamaño real y, si es inservible, reconstruye `/data` (ver 6.5).

---

## 7. Referencia de línea de comandos

```
Apknative.exe                          Abre la ventana principal
Apknative.exe <ruta\al.apk>            Instala un APK
Apknative.exe --launch <paquete>       Inicia la app directamente (es lo que usan los accesos del escritorio)
```

---

## 8. Datos y directorios

| Uso | Ubicación |
|---|---|
| Entorno (adb / emulator / imágenes) | Incluido en el paquete, o `%APPDATA%\apknative\runtime` (portable ligera) |
| Imagen del sistema extraída | `%APPDATA%\apknative\system-images` |
| AVD / apps instaladas / instantáneas | `%APPDATA%\apknative\avd` |
| Iconos de apps | `%APPDATA%\apknative\icons\<paquete>.ico` |
| Configuración y lista de apps | `%APPDATA%\apknative\settings.json` / `apps.json` |
| Registros / informes de diagnóstico | `%APPDATA%\apknative\logs\` |
| Carpeta compartida Windows ↔ Android | `%USERPROFILE%\ApknativeShared` ↔ `/sdcard/ApknativeShared` |

> El directorio general de datos puede cambiarse con «Configuración → Integración y archivos → Directorio general de datos». La ubicación activa se guarda en `%APPDATA%\apknative\data-dir.txt`; si el disco no está disponible, Apknative avisa y usa el directorio predeterminado sin borrar nada (ver 6.14).
>
> «Restablecer datos de Android» solo borra la capa de datos de usuario; la imagen del sistema y los archivos APK se conservan. Actualizar la aplicación no borra el entorno, las apps instaladas ni las instantáneas.
>
> Conviene dejar espacio libre en C:: la imagen extraída + la partición de datos + las instantáneas pueden sumar varios GB. Si falta espacio, la instalación o el inicio pueden fallar.

> Compatibilidad con ApkStart: si vienes de la versión anterior y solo existe `%APPDATA%\apkstart`, Apknative reutiliza esa carpeta para no perder apps, configuración ni instantáneas. El AVD y las instantáneas conservan el identificador interno `apkstart.avd`; es solo un nombre de archivo heredado, no el nombre del producto. En la versión de Microsoft Store, la carpeta de datos es `%USERPROFILE%\Apknative` para evitar la redirección de AppData.

---

## 9. Ayuda y comentarios

Cuando reportes un problema, adjunta estas tres cosas: aceleran mucho la localización.

1. **Informe de diagnóstico**: Configuración → Diagnóstico y reparación → Exportar informe de diagnóstico;
2. **Las últimas 20 líneas de app.log**: `%APPDATA%\apknative\logs\app.log`;
3. **Tu versión y formato**: por ejemplo, «Microsoft Store 1.0.1» o «Portable completa 1.0.1».

- GitHub: [github.com/Dreftian/Apknative](https://github.com/Dreftian/Apknative) (Issues / Releases)

---

*Este manual corresponde a v1.0.1 y se actualiza con cada versión. Si el texto de la interfaz difiere ligeramente de lo aquí descrito, prevalece lo que muestre la aplicación.*
