# Apknative 1.0.2

Versión de mantenimiento centrada en la orientación horizontal y en dos fallos que afectaban a los juegos.

## Orientación horizontal visible y persistente

- Cada tarjeta de aplicación incluye ahora tres botones: **Seguir app**, **Horizontal** y **Vertical**.
- La elección se guarda por aplicación y se aplica al instante si la app está abierta: se reinicia el panel, se vuelve a abrir la app y se reconecta la ventana.
- Si la orientación global está fijada, los botones muestran el estado y explican que primero hay que volver a «Seguir app» en Configuración.
- El menú de la bandeja ofrece las mismas tres opciones con la activa marcada, sin tener que abrir la ventana principal.

## Correcciones

- **Diálogo «¿Seguro que quieres salir?» al abrir juegos**: Apknative enviaba una tecla Atrás después de arrancar la app para cerrar un aviso del sistema. Los juegos lo interpretaban como una orden de salir y mostraban un diálogo sobre el juego. Ya no se envía esa tecla.
- **Cambio de orientación sin corromper Android**: al girar el panel, el emulador se apaga de forma ordenada en lugar de recibir un cierre forzado. Así se evita que el registro de paquetes de Android quede a medias y que el siguiente arranque falle con un error de `qemu-system-x86_64`.
- **Marca unificada**: se eliminaron los restos visibles de la marca anterior en la interfaz, el manual, los enlaces y el nombre del elemento de inicio de Windows.

## Nota sobre Ninja Revolution 64

Tras reparar el registro de paquetes de Android, el juego descarga su actualización de 199,70 MB en horizontal a 1920×1080. El bloqueo anterior no era del servidor del juego: el entorno Android había quedado con datos de paquetes corruptos y Apknative enviaba una tecla Atrás al arrancar. Ambos problemas están corregidos.
