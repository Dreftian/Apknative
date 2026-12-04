# Apknative v1.0.1

Versión de mantenimiento que incorpora todo lo nuevo de ApkStart 0.6.6 y corrige el fallo que impedía instalar APK cuando la partición `/data` se quedaba en 64 MB.

## Lo más importante

### Arreglo real de `/data` (64 MB → tamaño configurado)

Cuando Android se cerraba de golpe, el sistema de archivos quedaba marcado con error (`s_state=3`) y `resize2fs` se negaba a ampliarlo. La app ignoraba ese fallo, así que el entorno arrancaba con solo 64 MB y cualquier instalación terminaba en «espacio insuficiente».

Ahora Apknative:

- Detecta el estado real del sistema de archivos antes de ampliar.
- Ejecuta `e2fsck` para reparar la marca de error y reintenta `resize2fs`.
- Ajusta el tiempo de espera al tamaño de la imagen (hasta 30 minutos para 1 TB).
- Verifica el tamaño real de `/data` y, si la imagen es inservible, la reconstruye.
- Borra también `${img}.qcow2` al reconstruir, para que el sistema invitado no siga usando la imagen antigua de 64 MB.

### Todo lo nuevo de ApkStart 0.6.6

- **Retomar un emulador en segundo plano**: al reabrir la app se recuperan las instantáneas, la orientación y el estado del entorno aunque el proceso se haya iniciado en otra sesión.
- **Particiones de datos de hasta 1 TB**: la ampliación ya no se corta por el límite fijo de 180 segundos.
- **Aviso si falta el disco de datos**: si el directorio de datos está en un disco extraíble o una unidad de red desconectada, la app lo explica y evita crear una segunda copia de los datos.
- **Guardado de ajustes más robusto** cuando OneDrive o el antivirus bloquean el archivo.
- **Root con Magisk (experimental)** y **migración del directorio de datos con un clic**.

## Descargas

| Archivo | Contenido |
|---|---|
| `Apknative-1.0.1-Setup.exe` | Instalador con runtime Android incluido (~1,4 GB). Funciona sin conexión desde el primer inicio. |
| `Apknative-v1.0.1-win64-portable.zip` | Portable ligero (~100 MB). Descarga el runtime en el primer inicio. |
| `Apknative-runtime-v1.0.1.zip` | Runtime completo (~1,4 GB) para usar el portable sin conexión. |
| `Apknative-v1.0.1-manifest.json` + `Apknative-v1.0.1-app.zip` | Actualización incremental para instalaciones que ya tienen el runtime. |

## Actualización

- Tus apps instaladas, datos, AVD y snapshots se conservan.
- Si vienes de 1.0.0, el aviso de nueva versión aparece en **Configuración → Actualizaciones**; también puedes descargar el instalador o el portable de esta página.
- El manual integrado ahora sigue el idioma de la interfaz: español, inglés o chino. Las secciones nuevas de Magisk (6.13) y migración de datos (6.14) están disponibles en español.

## Requisitos

- Windows 10/11 x64.
- Virtualización por hardware recomendada (WHPX o AEHD). Sin ella, el entorno funciona en modo software y arranca más lento.
- ~2 GB de RAM libres para el entorno Android (más según la app).

## Notas

- Esta versión se publica solo en GitHub. El paquete MSIX para Microsoft Store no forma parte de esta entrega.
- Apknative es un fork en español de [ApkStart](https://github.com/RoutineMiku/apkstart). Gracias al proyecto original por la base y a todos los contribuidores.

**Código fuente**: [github.com/Dreftian/Apknative](https://github.com/Dreftian/Apknative)
