# Guía de carga a la Store de Apknative (para copiar y pegar)

> Ordenada según las páginas de Partner Center. Los bloques marcados **[Copiar]** se pegan tal cual; los marcados **[Subir]** se seleccionan desde un archivo local.
> El proceso completo tarda unos 15 minutos. Lo único que requiere atención es el paso 2: copiar los dos valores de identidad.

---

## 0. Comprobación previa

- [ ] `dist/store/Apknative_1.0.0.0_x64.msix` existe, ~1,5 GB
- [ ] La identidad del paquete ya tiene los valores reales (ver paso 2; actualmente `RoutineMiku.ApkStart`)
- [ ] La política de privacidad tiene una URL accesible públicamente

---

## 1. Crear el producto

1. Inicia sesión en <https://partner.microsoft.com/dashboard>
2. **Apps and games → New product → MSIX or PWA app**
3. Nombre del producto: `Apknative`
   - Si está ocupado, usa `Apknative Ejecutor de aplicaciones Android` (solo afecta la presentación, no la identidad del paquete)

---

## 2. Obtener los valores de identidad (**clave**)

**Product management → Product identity**; copia la línea completa:

```
Package/Identity/Name       = RoutineMiku.ApkStart
Package/Identity/Publisher  = CN=58CA1DED-8AB3-4D0D-AF50-62C9B781AA4D
```

> Confirmado (2026-11-16): **estos dos valores ya son los predeterminados de `build/msix.js` y `electron-builder.yml`**; al ejecutar `node build/msix.js` se genera la identidad correcta.
> Además, `build/msix.js` incluye una protección: si Publisher no contiene `58CA1DED`, termina con código 3, para no volver a empaquetar con una identidad de marcador (ya ocurrió antes con un paquete de una versión anterior, que quedó inservible).
> Si en el futuro Partner Center muestra valores distintos, vuelve a ejecutar:
>
> ```powershell
> node build/msix.js --identity "RoutineMiku.ApkStart" --publisher "CN=58CA1DED-8AB3-4D0D-AF50-62C9B781AA4D"
> ```

Al terminar el empaquetado se verifica: identidad del manifiesto idéntica, `Version="1.0.0.0"` y md5 de los 7 Assets de `build/store-assets`.
**No subas el paquete antes de completar el paso 2**; una identidad de marcador se rechaza de inmediato.

---

## 3. Packages — subir el paquete

**Packages → Upload package**

- **[Subir]** `dist/store/Apknative_1.0.0.0_x64.msix`
- La subida es de unos 1,5 GB; según tu ancho de banda de subida puede tardar entre 5 y 20 minutos. No actualices la página.
- Cuando pase la validación aparecerá «Package accepted».

Errores comunes:

| Error | Causa |
|---|---|
| `0x800B0109` | El Publisher no coincide con la firma → valor de identidad mal copiado; vuelve al paso 2 |
| `0x80080204` | Estructura del manifiesto no válida → vuelve a empaquetar con el `build/msix.js` actual (`Square71/310` debe estar en `DefaultTile`) |
| `Invalid package identity name` | El `Name` tiene espacios o no respeta mayúsculas y minúsculas |

---

## 4. Store listing — Español (idioma predeterminado)

**Short description** (≤100 caracteres) **[Copiar]**
```
Ejecuta apps Android en Windows con doble clic en un APK. Cada app en su propia ventana.
```

**Description** **[Copiar]**
`docs/store-listing.md`, sección 3, bloque «Español (Latinoamérica)» (desde `Apknative convierte las apps Android...` hasta `...compras dentro de la app.`)

**Product features** (máximo 20; pega una por una) **[Copiar]**
```
Instala un APK con doble clic, sin abrir la interfaz de un emulador
Cada app crea su propio icono en el Escritorio y su acceso en el Menú Inicio
Cada app se ejecuta en su propia ventana, con pantalla completa y tamaño recordado
Detecta apps verticales y horizontales y las ajusta a la proporción correcta
La búsqueda de Windows encuentra por nombre las apps Android instaladas
Carpeta compartida con sincronización bidireccional entre Windows y Android
El runtime completo va incluido; no se descarga contenido ejecutable al usarlo
Runtime bajo demanda y liberado en reposo; contenedor ligero con dependencias mínimas
Sin adaptador de red virtual ni controlador de kernel: usa la conexión del equipo
Concede permisos del runtime automáticamente y reintenta las apps que se cierran
```

**Screenshots** (≥1, 1366×768 o mayor) **[Subir]**
1. `docs/store-shots/1-main.png`
2. `docs/store-shots/2-window.png`

**Store logos**: se puede omitir (los iconos ya están en `Assets/` del MSIX; los 7 están completos)

---

## 5. Store listing — English (opcional)

Si agregas **English (United States)** como idioma adicional, traduce los mismos campos de la sección 4. Este repositorio no mantiene una copia en inglés del listing.

---

## 6. Properties

- **Category**: Developer tools → **Utilities & tools**
- **System requirements** **[Copiar]**
```
Windows 10 versión 2004 (build 19041) o posterior, x64. Para la aceleración por hardware hay que activar «Plataforma de hipervisor de Windows» (Windows Hypervisor Platform). Se recomiendan 8 GB de RAM y unos 4 GB de espacio libre para la imagen del sistema.
```
- **Privacy policy URL** **[Copiar]**
  ```
  https://github.com/Dreftian/Apknative/blob/main/docs/privacy.md
  ```
  (ya está en `main`; no hace falta gestionar visibilidad de ramas)
- **Support contact**: tu correo + `https://github.com/Dreftian/Apknative/issues`

---

## 7. Age ratings (cuestionario IARC)

- La app no contiene contenido propio, pero **puede ejecutar apps Android de terceros** → marca «los usuarios pueden acceder a contenido de terceros»
- Sin contenido generado por usuarios, sin funciones sociales, sin ubicación y sin compras dentro de la app
- Normalmente resulta 3+ / Everyone

---

## 8. Submission options → Notes for certification **[Copiar]**

`docs/store-listing.md`, sección 6 completa (en español). Lo esencial: el emulador y la imagen van dentro del paquete, en tiempo de ejecución no se descarga contenido ejecutable, el primer inicio solo descomprime localmente y WHPX forma parte de Windows.

---

## 9. Enviar

**Review and publish → Submit for certification**

- El primer paquete suele tardar de 1 a 3 días hábiles
- Los motivos de rechazo más comunes: capturas que no coinciden con la interfaz, política de privacidad con 404 y notas de certificación demasiado breves; esta guía cubre los tres.
