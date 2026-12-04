# Versión de Microsoft Store (MSIX)

Los scripts y cambios de la app en este directorio tienen como objetivo producir un paquete de Microsoft Store **«una descarga y listo»**: incluye el emulador de Android, platform-tools y la imagen del sistema, sin que el usuario tenga que desplegar nada en línea.

> Estado en una frase: **la cadena de empaquetado está lista; que se publique o no depende de que tengas una cuenta de Partner Center.**
> La parte que se puede automatizar (manifiesto, iconos, empaquetado, autofirma, validación) está documentada aquí; la parte que debe hacerse a mano en la web (registrar la cuenta, subir, completar el listing, enviar a certificación) está al final como lista de verificación.

---

## 1. En qué se diferencia del instalador NSIS actual

| | NSIS (`npm run build:exe`) | MSIX (versión de Store) |
|---|---|---|
| Ubicación de instalación | `%LOCALAPPDATA%\Programs\Apknative` (escribible) | `C:\Program Files\WindowsApps\...` (**solo lectura**) |
| Directorio de datos del usuario | `%APPDATA%\apknative` | `%USERPROFILE%\Apknative\data` |
| Ubicación del runtime | Se instala en el directorio de instalación, escribible | Se ejecuta dentro del paquete en solo lectura; la imagen se expande al directorio de datos |
| Actualización automática | Sí (descarga → reemplaza el exe → reinicia) | **Desactivada**; las actualizaciones van por la Store |
| Aceleración por hardware | WHPX o descarga e instala el controlador de kernel AEHD | **Solo WHPX** (MSIX no permite instalar controladores ni elevar privilegios) |
| Firma | No hace falta (SmartScreen queda a cargo del usuario) | No hay que firmar al enviar; la Store vuelve a firmar |

Por qué el directorio de datos sale de `%APPDATA%`: en una app full-trust de MSIX, las **escrituras** bajo `%APPDATA%` / `%LOCALAPPDATA%` se redirigen a `%LOCALAPPDATA%\Packages\<nombre de familia del paquete>\LocalCache\...`, mientras que las variables de entorno y las API siguen devolviendo la ruta real anterior a la redirección. Desde el directorio de datos se lanzan `emulator.exe` / `adb.exe`; si el proceso hijo y el padre tienen «vistas» distintas de esas rutas, aparece el clásico «el archivo está ahí pero no se encuentra». Al poner el directorio de datos en `%USERPROFILE%\Apknative` (fuera de AppData, sin virtualización), ambos procesos ven los mismos archivos reales y este tipo de problema desaparece. El código está en `STORE_BUILD`, en `src/core/store.js`.

---

## 2. Cómo generar este paquete

### 2.1 Tres caminos, elige uno

**A. Totalmente sin conexión (recomendado, el más estable)**

```powershell
node build/pack.js      # genera dist/Apknative-win64-portable (contenedor, ~228 MB)
node build/msix.js      # copia build/runtime al paquete y genera el MSIX
```

`build/msix.js` usa preferentemente `dist/Apknative-win64-portable` como carga útil (no necesita red) y copia `build/runtime` a `app\resources\runtime`, equivalente a `extraResources` de electron-builder, pero sin descargar el conjunto de herramientas desde un CDN. Si `build/runtime` no existe, ejecuta antes `node build/prepare-runtime.js` (o `npm run runtime`).

**B. Un solo comando (con electron-builder)**

```powershell
npm run build:appx
```

Ejecuta `electron-builder --win appx --x64 --config electron-builder.yml` y genera `dist/release/Apknative-<versión>.appx`. ⚠️ Este paso descarga el conjunto de herramientas de electron-builder desde un CDN; **sin conexión o con red inestable se descomprime a medias** (en `win-unpacked` solo queda `electron.exe` y no se copia `resources/runtime`), y el paquete resultante queda sin runtime. Si ocurre, vuelve a A.

**C. Armar el paquete a mano (máximo control)**

```powershell
npx electron-builder --win dir --x64 --config electron-builder.yml
node build/msix.js --payload dist/release/win-unpacked

# Para probarlo localmente, añade --sign (genera un certificado autofirmado y firma)
node build/msix.js --sign
```

El resultado queda en `dist/store/Apknative_<versión de cuatro partes>_x64.msix`. Al final, el script comprueba con ZipFile que el paquete contenga `AppxManifest.xml`, `AppxBlockMap.xml` y `[Content_Types].xml` (si falta uno, no se puede instalar) e imprime la confirmación de que el runtime está incluido.

> **Tamaño del paquete**: actualmente unos 1,5 GB. De ellos, 1,1 GB son `system.img.xz`, recompreso con el nivel predeterminado (preset 6); la distribución original con `preset 9|EXTREME` ocupa solo unos 470 MB.
> Para reducirlo a ~850 MB: regenera la imagen con `npm run runtime` y vuelve a empaquetar (es un proceso puro de CPU, de unos 30 a 40 minutos; solo afecta el tamaño del paquete, no la ejecución).

### 2.2 Qué hay que tener instalado

- Node ≥ 20 (ya disponible)
- **`makeappx.exe`**: Windows 11 **no lo incluye**. `build/msix.js` lo busca en este orden:
  1. `PATH`
  2. `C:\Program Files (x86)\Windows Kits\10\bin\<versión>\x64\makeappx.exe`
  3. La caché de electron-builder (basta con haber ejecutado una vez `--win appx`)

  Instalación por separado: <https://developer.microsoft.com/windows/downloads/windows-sdk/>
  (marca solo Windows SDK; no hace falta instalar Visual Studio).

  Si no lo encuentra, el script deja el directorio de stage en `dist/store/.stage` e imprime un comando `makeappx pack` listo para copiar y ejecutar; no se pierde el trabajo.

---

## 3. Dos valores que hay que revisar antes de enviar a la Store

Los valores `Identity/@Name` e `Identity/@Publisher` del manifiesto MSIX deben ser **literalmente** iguales a `Package/Identity/Name` y `Package/Identity/Publisher` que muestra Partner Center → **Product management → Product identity**. Un solo carácter de diferencia y el paquete se rechaza.

Valores predeterminados actuales (ya confirmados en Partner Center):

```
Identity Name      = RoutineMiku.ApkStart
Identity Publisher = CN=58CA1DED-8AB3-4D0D-AF50-62C9B781AA4D
PublisherDisplayName = RoutineMiku
```

Tres formas de cambiarlos, elige una:

```powershell
# 1) Editar appx.identityName / appx.publisher en electron-builder.yml
# 2) Editar los valores predeterminados IDENTITY / PUBLISHER al inicio de build/msix.js
# 3) Sobrescribir con variables de entorno o argumentos de línea de comandos (recomendado, sin tocar el código)
node build/msix.js --identity "RoutineMiku.ApkStart" --publisher "CN=58CA1DED-8AB3-4D0D-AF50-62C9B781AA4D"
$env:APKSTART_MSIX_IDENTITY="RoutineMiku.ApkStart"
$env:APKSTART_MSIX_PUBLISHER="CN=58CA1DED-8AB3-4D0D-AF50-62C9B781AA4D"
```

---

## 4. Prueba de instalación local (solo para autocomprobación; no hace falta para publicar)

> ⚠️ La firma local **necesita el Windows SDK completo**. El conjunto `winCodeSign` de la caché de electron-builder está recortado; su `signtool.exe` falla al firmar MSIX con `A required function is not present` (le falta el proveedor SIP de MSIX). Con el Windows SDK instalado, usa `C:\Program Files (x86)\Windows Kits\10\bin\<versión>\x64\signtool.exe` y funciona.

```powershell
node build/msix.js --sign          # genera el certificado autofirmado e intenta firmar
# Si el paso anterior indica que signtool no está disponible, firma a mano con el del SDK:
& "C:\Program Files (x86)\Windows Kits\10\bin\10.0.26100.0\x64\signtool.exe" `
  sign /fd SHA256 /a /f dist\store\Apknative-test.pfx /p 'Apknative!test' `
  dist\store\Apknative_1.0.1.0_x64.msix

# Confiar en el certificado desde PowerShell como administrador (una sola vez)
Import-PfxCertificate -CertStoreLocation 'Cert:\LocalMachine\TrustedPeople' `
  -FilePath 'dist\store\Apknative-test.pfx' `
  -Password (ConvertTo-SecureString 'Apknative!test' -Force -AsPlainText)
Add-AppxPackage -Path 'dist\store\Apknative_1.0.1.0_x64.msix'
```

Desinstalar: `Get-AppxPackage -Name RoutineMiku.ApkStart | Remove-AppxPackage`

El Subject del certificado autofirmado debe coincidir con el `Publisher` del manifiesto; si no, aparecen `0x800B0109` / `0x80073CF3`.

---

## 5. Limitaciones conocidas (incluirlas en el listing para que el usuario no las descubra por su cuenta)

0. **Después de instalar no se descarga nada más**. El emulador, platform-tools y la imagen del sistema están en el paquete; la única acción puntual es expandir `system.img.xz` a `%USERPROFILE%\Apknative\data\system-images` (unos 3,3 GB, alrededor de un minuto, descompresión local). La animación del primer arranque indica que los componentes del runtime vienen incluidos y que no se descarga nada. Restricciones de código: `provision.systemImageInfo()` / `playImageInfo()` consideran la **imagen comprimida como presente**, y `autoDeploy()` de `main.js` omite la red cuando el runtime es integrado (ver `bundledRuntimeDir`).
1. **Actualización completa del paquete**: MSIX no tiene descarga diferencial; en cada versión el usuario vuelve a descargar unos 1,5 GB.
2. **El primer inicio expande la imagen**: `system.img.xz` (472 MB) se expande a ~3,3 GB y tarda alrededor de un minuto. El destino es `%USERPROFILE%\Apknative\data\system-images`, fuera del directorio de solo lectura del paquete. Si quieres «cero espera tras instalar», puedes distribuir la imagen ya expandida; el paquete pasaría de ~1,5 GB a unos 4,4 GB (`build/msix.js` opta por «descarga pequeña + una expansión local»).
3. **Solo funciona WHPX**: la versión de Store no puede instalar el controlador de kernel AEHD. El usuario debe marcar «Plataforma de hipervisor de Windows» en «Activar o desactivar características de Windows»; si no, cae en emulación por software TCG (muy lenta).
4. **Sin actualización automática**: las actualizaciones las gestiona la Store (Configuración → Aplicaciones → Actualizaciones).
5. **Los datos de Android sobreviven a la desinstalación**: están en `%USERPROFILE%\Apknative\data`; desinstalar el MSIX no los borra automáticamente (lo cual es bueno), pero «Restablecer la aplicación» sí.

---

## 6. Partes que deben hacerse a mano (los scripts no las reemplazan)

1. **Registrar una cuenta de desarrollador**: <https://storedeveloper.microsoft.com>
   (el acceso antiguo de cuenta individual de Partner Center costaba 19 USD por única vez; según la documentación de Microsoft, el nuevo acceso es gratuito, a cambio de verificación de identidad con documento y selfie. Toma como referencia el importe que muestre la página de registro en ese momento).
2. **Reservar el nombre de la app** → obtener `Package/Identity/Name` y `Package/Identity/Publisher`.
3. **Subir el paquete**: se aceptan `.msix`, `.appx` y `.msixbundle`; en Windows 10+ se recomienda `.msixupload` (con archivos de símbolos hay análisis de fallos), pero también se permite subir directamente un `.appx` de x64. El límite de la Store es **25 GB por paquete**; el nuestro ronda los 1,5 GB.
4. **Preparar el listing**:
   - capturas ≥ 1 (se recomiendan 4), **1366×768 o mayor**, PNG, ≤ 50 MB, máximo 10
   - descripción en español (las 3 primeras frases son las más importantes), categoría «Utilidades y herramientas»
   - URL de la política de privacidad (la app no recopila datos personales, pero conviene publicar una página que explique el comportamiento de red)
5. **Cuestionario de clasificación por edad (IARC)**.
6. **Notes for certification** (notas para el revisor): este punto es **especialmente importante** para esta app. Copia el bloque de abajo y añade tu información:

   > Apknative es un ejecutor de aplicaciones Android. Incluye el emulador oficial de Android de Google (qemu-system-x86_64.exe) y una imagen de sistema AOSP, distribuidos dentro del paquete; en tiempo de ejecución no descarga ningún contenido ejecutable. El usuario hace doble clic en su propio archivo .apk para ejecutar esa app Android como una ventana de Windows. La app no instala por su cuenta ningún APK proveniente de la red. En el primer inicio expande la imagen del sistema de unos 3,3 GB en %USERPROFILE%\Apknative\data (necesario para que el emulador funcione). La aceleración por hardware depende de WHPX, incluido en Windows; no instala controladores ni servicios.
7. **Lo que no se puede automatizar**: la Store submission API (autenticación con Azure AD) permite enviar mediante programación, pero una vez que se crea un envío con la API ya no se puede editar en la web de Partner Center (queda en un estado de error irrecuperable). Por eso se recomienda «CI genera el paquete → subida y formularios en la web → envío», y no empezar por la API.

---

## 7. Ubicación del código relacionado

| Archivo | Función |
|---|---|
| `build/msix.js` | Prepara el stage, genera los 5 iconos de Store, escribe `AppxManifest.xml`, llama a `makeappx` y, opcionalmente, autofirma |
| `electron-builder.yml` | Sección `appx` (identity / publisher / capabilities / idiomas / versión mínima del sistema) |
| `src/core/store.js` | Detección de `STORE_BUILD` (`process.windowsStore`) y redirección del directorio de datos |
| `src/core/provision.js` | Manejo del directorio de runtime de solo lectura: los ejecutables quedan en el paquete y los datos escribibles se redirigen |
| `src/main.js` | La versión de Store desactiva la autactualización y, para AEHD, sugiere activar WHPX |
