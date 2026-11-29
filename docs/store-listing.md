# Materiales de envío a Microsoft Store (Apknative 1.0.0)

> Este archivo sirve para copiar y pegar directamente en los formularios de Partner Center. El paquete, los iconos y el manifiesto los generan los scripts; solo «registrar cuenta → reservar nombre → subir → enviar a certificación» debe hacerse a mano en la web.

---

## 1. Información básica

| Campo | Valor |
|---|---|
| Product name | `Apknative` |
| Category | Developer tools → Utilities & tools (alternativa: Productivity) |
| Price | Free (gratis) |
| Package | `dist/store/Apknative_1.0.0.0_x64.msix` (x64, ~1,5 GB) |
| Idiomas admitidos | Español (Latinoamérica) / English (United States), opcional |
| Sitio web | https://github.com/Dreftian/Apknative |
| Correo de soporte | <!-- escribe tu correo --> |
| Política de privacidad | https://github.com/Dreftian/Apknative/blob/main/docs/privacy.md (o una página propia) |
| Descargas | GitHub Releases: https://github.com/Dreftian/Apknative/releases (única fuente) |
| Identidad MSIX (no cambiar) | `RoutineMiku.ApkStart` / `CN=58CA1DED-8AB3-4D0D-AF50-62C9B781AA4D` |

### Novedades de esta versión (Partner Center → **What's new in this version**, copiar y pegar)

```
1.0.0:
· Nueva etapa como Apknative: interfaz en español latinoamericano por defecto y 8 idiomas disponibles con cambio en caliente.
· Micrófono del equipo disponible para apps de voz, llamadas y grabación; se activa o desactiva en Configuración → Rendimiento y recursos.
· Preferencia de GPU: prioriza la GPU dedicada o la integrada, muestra si la selección se aplicó y mantiene la degradación automática ante fallos.
· Diagnóstico más preciso del traductor ARM y de las apps con detección antiemulador: se informa la limitación real de compatibilidad en lugar de sugerir un reinicio inútil.
· Manual integrado con tutoriales que se abren según el error detectado; autodiagnóstico de runtime, permisos adb, disco, partición de datos, instantáneas y ajustes.
· Ventanas nativas multi-app (experimental) para mantener varias apps abiertas y recuperar su estado; Configuración con búsqueda y categorías.
· Actualizaciones incrementales de la versión portable desde GitHub Releases; la versión de Microsoft Store se actualiza desde la Store.
· Correcciones de audio, arranque, orientación de pantalla y escalado en monitores al 125 % / 150 %.
```

---

## 2. Descripción corta (≤100 caracteres)

**Español (Latinoamérica)**
```
Ejecuta apps Android en Windows con doble clic en un APK. Cada app en su propia ventana.
```

---

## 3. Descripción detallada (≤10.000 caracteres)

**Español (Latinoamérica)**

```
Apknative convierte las apps Android en software normal de Windows: se instalan y se abren como cualquier otro programa.

No hace falta abrir un emulador, configurar ADB ni buscar una imagen del sistema. Después de instalar Apknative, haz doble clic en un archivo .apk desde el Explorador de archivos: la app lo analiza, lo instala y crea un acceso directo en el Escritorio y en el Menú Inicio con el icono real de la aplicación. A partir de ahí, ese acceso directo abre directamente la app Android.

■ Una app, una ventana
Cada app Android se ejecuta en su propia ventana: las apps verticales conservan la proporción del teléfono y ocupan toda la altura de la pantalla; las horizontales se ajustan a 16:9. En modo ventana puedes moverla y cambiar su tamaño libremente, y cada app recuerda el suyo. F11 alterna entre pantalla completa y ventana.

■ Se encuentra como cualquier programa
Al instalar un APK se crean accesos directos en el Escritorio y en el Menú Inicio. La búsqueda de Windows encuentra la app por su nombre y la barra de tareas la agrupa por aplicación.

■ Archivos compartidos
%USERPROFILE%\ApknativeShared se sincroniza en ambos sentidos con /sdcard/ApknativeShared dentro de Android. Los archivos que guarda una app Android aparecen de inmediato en Windows.

■ Una descarga y listo
El paquete incluye el runtime completo de Android (emulador, platform-tools e imagen del sistema). Durante el uso no se descarga ningún contenido ejecutable.

■ Ligero
El contenedor no usa frameworks de interfaz y mantiene las dependencias al mínimo. El runtime se inicia cuando hace falta y se libera al quedar inactivo.

■ Red del equipo
Android usa NAT en modo usuario de QEMU y sale por la tarjeta de red física del equipo. No se crea ningún adaptador ni conmutador virtual y no hay que instalar controladores.

──────────── Requisitos del sistema ────────────
· Windows 10 versión 2004 (build 19041) o posterior, x64
· Hay que activar «Plataforma de hipervisor de Windows» (Windows Hypervisor Platform / WHPX) en las características de Windows; es la única aceleración por hardware compatible con la versión de Microsoft Store (las apps de Store no pueden instalar controladores de kernel)
· Se recomiendan 8 GB de RAM o más; reserva unos 4 GB en el disco del sistema para expandir la imagen

──────────── Primer inicio ────────────
La primera vez se expande la imagen del sistema incluida en el paquete a %USERPROFILE%\Apknative\data (unos 3,3 GB; normalmente tarda menos de un minuto). Después, el arranque no necesita conexión.

──────────── Notas ────────────
· La versión de Microsoft Store se actualiza desde la Store; la app no se actualiza por su cuenta.
· Desinstalar la app no borra automáticamente los datos de %USERPROFILE%\Apknative\data. Para limpiarlo todo, elimina esa carpeta manualmente.
· La app no recopila datos personales, no incluye publicidad ni compras dentro de la app.
```

---

## 4. Lista de características (Features, máximo 20; cada una ≤200 caracteres)

1. Instala un APK con doble clic, sin abrir la interfaz de un emulador
2. Cada app crea su propio icono en el Escritorio y su acceso en el Menú Inicio
3. Cada app se ejecuta en su propia ventana, con pantalla completa y tamaño recordado
4. Detecta apps verticales y horizontales y las ajusta a la proporción correcta
5. La búsqueda de Windows encuentra por nombre las apps Android instaladas
6. Carpeta compartida con sincronización bidireccional entre Windows y Android
7. El runtime completo va incluido; no se descarga contenido ejecutable al usarlo
8. Runtime bajo demanda y liberado en reposo; contenedor ligero con dependencias mínimas
9. Sin adaptador de red virtual ni controlador de kernel: usa la conexión del equipo
10. Concede permisos del runtime automáticamente y reintenta las apps que se cierran

---

## 5. Capturas (al menos 1; se recomiendan 4)

Requisitos: PNG, **1366×768 o mayor**, máximo 50 MB por imagen, hasta 10 imágenes.

Orden recomendado:

1. Pantalla principal (tarjetas de apps instaladas)
2. Una app vertical en ejecución (muestra la ventana independiente y el ajuste a pantalla)

**Ya generadas, listas para subir** (1920×1080, cumplen el mínimo de 1366×768):

| Archivo | Tema |
|---|---|
| `docs/store-shots/1-main.png` | Doble clic en un APK y a ejecutar |
| `docs/store-shots/2-window.png` | Cada app en su propia ventana |

Para regenerarlas:

```powershell
npx electron build/store-shots.js
```

El script solo compone «interfaz real + fondo + texto»; no modifica la interfaz.
Las capturas originales `raw-*.png` las produce el modo de captura `--smoke` de la app (1920×1032).

---

## 6. Notes for certification (notas para el revisor, obligatorio)

```
Apknative es un ejecutor de aplicaciones Android para Windows. Incluye el emulador
oficial de Android de Google (qemu-system-x86_64.exe) y una imagen de sistema AOSP
dentro del paquete MSIX. No se descarga contenido ejecutable en tiempo de ejecución.

Cómo probar:
1. Instala el paquete y abre Apknative.
2. En el primer inicio se expande la imagen de sistema incluida en
   %USERPROFILE%\Apknative\data (~3,3 GB, alrededor de un minuto). Es una extracción
   local, no una descarga.
3. Arrastra cualquier .apk a la ventana (o haz doble clic en un .apk después de activar
   la asociación de archivos en Configuración) para instalarlo. Aparece un acceso
   directo en el Escritorio.
4. Haz doble clic en el acceso directo para ejecutar la app Android en su propia ventana.

Notas:
· La app no instala APK desde la red por su cuenta; el usuario debe proporcionar el
  archivo .apk.
· La aceleración por hardware usa Windows Hypervisor Platform (WHPX), que forma parte
  de Windows. No se instala ningún controlador ni servicio. Si WHPX no está habilitado,
  la app muestra instrucciones en lugar de degradarse en silencio.
· Si aparece el aviso de «aceleración por hardware no habilitada» en el equipo de
  prueba: es lo esperado en una instalación de Windows donde la característica opcional
  «Windows Hypervisor Platform» (HypervisorPlatform) está desactivada. La app no puede
  habilitarla por sí misma porque las apps MSIX no pueden elevar privilegios. Para
  habilitarla: Win+R → `optionalfeatures` → marca «Windows Hypervisor Platform» →
  Aceptar → reinicia. Todo sigue funcionando sin ella (emulación por software), pero
  mucho más lento. Es un ajuste de Windows, no un defecto de la app.
· App de escritorio de plena confianza (runFullTrust). Los datos se guardan en
  %USERPROFILE%\Apknative, fuera de AppData, para evitar que la virtualización de
  escritura de MSIX rompa los procesos secundarios.
· Sin telemetría, sin anuncios, sin compras dentro de la app y sin cuenta.
```

---

## 7. Clasificación por edad (cuestionario IARC)

- La app no contiene contenido propio, pero puede ejecutar apps Android de terceros → marcar «los usuarios pueden acceder a contenido de terceros».
- Sin contenido generado por usuarios, sin funciones sociales y sin uso de ubicación.
- Resultado habitual: 3+ / Everyone.

---

## 8. Pasos de carga (manual, unos 15 minutos)

1. Abre <https://partner.microsoft.com/dashboard> y entra en **Apps and games → New product → MSIX or PWA app**.
2. Reserva el nombre `Apknative` y ve a **Product management → Product identity**; copia `Package/Identity/Name` y `Package/Identity/Publisher`.
3. Los valores de identidad **ya están confirmados** (`RoutineMiku.ApkStart` / `CN=58CA1DED-…`); `node build/msix.js` genera el paquete correcto. El script tiene una protección: si Publisher no contiene `58CA1DED`, termina con código 3 y no produce un paquete inválido. Solo si Partner Center muestra valores distintos:
   ```powershell
   node build/msix.js --identity "<Identity/Name>" --publisher "<Identity/Publisher>"
   ```
4. **Packages** → sube `dist/store/Apknative_1.0.0.0_x64.msix` y espera a que pase la validación.
5. **Store listing** → completa las secciones 2 a 5, sube las capturas y elige la categoría.
6. **Pricing and availability** → Free; mercados: Latinoamérica + global.
7. **Submission options** → pega las notas de certificación de la sección 6.
8. **Age ratings** → completa el cuestionario IARC.
9. Envía a certificación. El primer paquete suele tardar de 1 a 3 días hábiles.

> No crees el primer envío con la Store submission API: una vez creado por API, ese envío ya no se puede editar en la web y queda en un estado de error irrecuperable.
