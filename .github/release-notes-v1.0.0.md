# Apknative v1.0.0

Primera versión estable de Apknative basada en ApkStart 0.6.4. Reúne todo el trabajo nuevo del proyecto original, mantiene la marca Apknative y deja la interfaz completamente en español.

## Lo nuevo

### Interfaz y experiencia

- **Interfaz en 8 idiomas**: chino, inglés, ruso, vietnamita, español, portugués, japonés y coreano. El cambio se aplica al instante, sin reiniciar.
- **Español como idioma predeterminado**, también para instalaciones que vienen de la versión anterior. La primera vez se muestra un selector de idioma con español preseleccionado.
- **Manual integrado** dentro de la app, con índice y tutoriales que se abren automáticamente según el error detectado.
- **Configuración con categorías y búsqueda** para encontrar cada opción sin recorrer listas largas.
- **Animación de inicio** y pantalla de bienvenida más ligeras.

### Rendimiento

- **Optimizaciones de memoria y CPU**: menor consumo en reposo, arranque más rápido y suspensión del entorno cuando no se usa.
- **Modos de recursos** (mínimo, equilibrado y máximo) que ajustan memoria, núcleos y prioridad según el equipo.
- **Arranque en segundo plano** opcional para que la primera app abra casi al instante.

### Android y compatibilidad

- **Entrada de micrófono** para llamadas de voz y grabación dentro de las apps Android.
- **Preferencia de GPU** (integrada o dedicada) para evitar fallos de renderizado en equipos con dos tarjetas.
- **Ventanas nativas multi-app (experimental)**: varias apps coexisten, cada una en su propia ventana.
- **Directorio de imagen de sistema personalizado**: permite usar una imagen Android propia ya descargada.
- **Auto-debug y autodiagnóstico** más completos, con reparaciones guiadas y verificación de dependencias (incluido el caso 0xC0000135).
- **Imagen Android 14 (API 34)** con traducción ARM para apps que solo traen bibliotecas ARM64/ARMv7.

### Marca y continuidad

- Producto renombrado a **Apknative** en toda la interfaz, los accesos directos y los nombres de los paquetes.
- Se conservan el identificador MSIX `RoutineMiku.ApkStart` y el AVD `apkstart` para no romper actualizaciones ni datos existentes.
- **Migración automática** desde ApkStart: la app reutiliza `%APPDATA%\apkstart` si es el único directorio existente, limpia asociaciones y restos del nombre anterior, y acepta los archivos de control con el formato antiguo.
- **Actualizaciones solo desde GitHub**: se consultan únicamente en GitHub Releases de `Dreftian/Apknative`, así que nunca se ofrece una versión de ApkStart como actualización.

## Descargas

| Archivo | Contenido |
|---|---|
| `Apknative-1.0.0-Setup.exe` | Instalador con runtime Android incluido (~1.4 GB). Funciona sin conexión desde el primer inicio. |
| `Apknative-v1.0.0-win64-portable.zip` | Portable ligero (~100 MB). Descarga el runtime en el primer inicio. |
| `Apknative-runtime-v1.0.0.zip` | Runtime completo (~1.4 GB) para usar el portable sin conexión. |
| `Apknative-v1.0.0-manifest.json` + `Apknative-v1.0.0-app.zip` | Actualización incremental para instalaciones que ya tienen el runtime. |

## Requisitos

- Windows 10/11 x64.
- Virtualización por hardware recomendada (WHPX o AEHD). Sin ella, el entorno funciona en modo software y arranca más lento.
- ~2 GB de RAM libres para el entorno Android (más según la app).

## Actualización desde la versión anterior (0.5.8)

- Tus apps instaladas, datos, AVD y snapshots se conservan.
- La primera apertura puede tardar unos segundos más mientras se migran los ajustes y se comprueba el runtime.
- Si tenías asociaciones `.apk` de la versión anterior, se mantienen y se limpian los restos del nombre ApkStart.

## Notas

- Esta versión se publica solo en GitHub. El paquete MSIX para Microsoft Store no forma parte de esta entrega.
- El manual integrado está en español; las traducciones de la interfaz se pueden cambiar en Configuración → Idioma.
- Apknative es un fork en español de [ApkStart](https://github.com/RoutineMiku/apkstart). Gracias al proyecto original por la base y a todos los contribuidores.

**Código fuente**: [github.com/Dreftian/Apknative](https://github.com/Dreftian/Apknative)
