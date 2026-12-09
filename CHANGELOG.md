# Changelog

Historial de cambios de Creative Pocket.

## [1.5.3] - 2026-12-08

### Ranking

- Los 8 participantes del ranking quedan identificados como ficticios: aviso «Ranking de demostración» al inicio de la pantalla, etiqueta «Participante de ejemplo» en la clasificación, «Ejemplo» en el podio y lectura para TalkBack.
- La posición del usuario ya no es fija por período (antes era siempre #9, #2 y #5): se calcula comparando su XP real guardado en el dispositivo con los puntos de ejemplo.
- Los puntos de los participantes de ejemplo ya no se ajustan alrededor del XP del usuario; se muestran siempre con sus valores fijos.
- El usuario se distingue con «Tú» y «Tu progreso real».
- No cambia el sistema de XP ni se agrega un ranking en tiempo real.

### Versión

PATCH: corrige cómo se presentan los datos del ranking existente sin agregar funciones nuevas.

### Issue

- [#98 - Ranking con participantes de ejemplo](https://github.com/mariazenzano/Creative-Pocket/issues/98)

## [1.5.2] - 2026-12-08

### Política de privacidad

- La política (`privacidad.html`) ya no afirma que los datos nunca salen del dispositivo: explica el inicio de sesión con Google Sign-In y Firebase Authentication, qué datos registra Firebase (identificador, correo, nombre y foto que entrega Google) y que la app solo usa el nombre.
- Separa los datos guardados solo en el dispositivo (progreso, XP, racha, preferencias y recordatorios) de los gestionados por Firebase.
- Indica que el usuario creado dentro de la app guarda solo el nombre en el dispositivo y que la contraseña no se guarda ni se envía.
- Explica cómo eliminar los datos locales y cómo solicitar la eliminación de la cuenta de Firebase.
- Corrige el correo de contacto, que terminaba en `@gmail.com.bo` (dominio no válido), por `marifer.zenzano@gmail.com`, el mismo de la página de eliminación de cuenta.

### Versión

PATCH: corrige la información de la política de privacidad para que coincida con el funcionamiento real de la app; no cambia funciones ni la forma de usarla.

### Issue

- [#94 - Política de privacidad que diga la verdad sobre el login](https://github.com/mariazenzano/Creative-Pocket/issues/94)

## [1.5.1] - 2026-12-08

### Accesibilidad

- El área táctil mínima (`theme.sizes.touchTarget`) pasa de 44 a 48 dp.
- Los controles pequeños (botones de regresar, cerrar, borrar, copiar, filtros y casillas) alcanzan 48 dp mediante `hitSlop`, sin cambiar su tamaño visual.
- Ningún texto mide menos de 12: los tokens `text.caption` y `text.mini` pasan a 12, y se ajustan los textos de 9 a 11 px en `NotificationCard`, `MetricCard`, `LevelBanner`, `MapNode`, islas del mapa, perfil, ajustes e ilustraciones del quiz.
- Todos los botones y controles tienen `accessibilityRole` y `accessibilityLabel` para lectores de pantalla como TalkBack; las pestañas, filtros, opciones y casillas anuncian además si están seleccionados o desactivados.

### Versión

PATCH: mejora la accesibilidad de lo que ya existía sin agregar funciones nuevas ni cambiar el uso de la app.

### Issue

- [#93 - Accesibilidad: áreas táctiles y tamaños de letra](https://github.com/mariazenzano/Creative-Pocket/issues/93)

## [1.5.0] - 2026-12-08

### Onboarding

- El onboarding pasa a tener 4 pantallas: la de bienvenida que ya existía y tres nuevas que explican el XP, los retos, y las islas y el mapa de la app.
- Botones «Siguiente», «Saltar» y «Comenzar» para avanzar, omitir o terminar el recorrido; el botón atrás de Android vuelve a la pantalla anterior.
- Conexión con el login: un usuario nuevo pasa por Login → onboarding → Inicio, tanto con Google como con usuario y contraseña.
- Se guarda con AsyncStorage si el usuario completó o saltó el onboarding, para que no vuelva a aparecer.
- Las pantallas nuevas siguen el modo claro y oscuro de la app.

### Versión

MINOR: agrega una función nueva (el recorrido de bienvenida) sin romper ni cambiar el uso de las funciones existentes.

### Fixed
- Corrección de la distribución y estructura del contenido de la pantalla de onboarding.
- Mejora del desplazamiento vertical para adaptar el contenido a diferentes tamaños de pantalla.
- Reorganización de la posición del botón de retroceso y del pie de pantalla.
- Ajuste del ancho del contenedor de tarjetas de actividades para mejorar su distribución.

### Issue
[#92 - Ajustes en la pantalla de onboarding](https://github.com/mariazenzano/Creative-Pocket/issues/92)

## [1.4.0] - 2026-12-06

### Added
- Implementación de un sistema de rachas basado en los días reales de práctica.
- Incorporación de un calendario semanal dinámico que marca las fechas en las que se completaron actividades.
- Persistencia de las fechas de práctica mediante AsyncStorage.
- Cálculo automático de días consecutivos de actividad.

### Issue
[- #98 - Racha y calendario con datos reales.](https://github.com/mariazenzano/Creative-Pocket/issues/95)

## [1.3.1]

### Mejoras

- Incorporación de un botón «Saltar» en la introducción en video para acceder directamente al inicio de sesión.
- Implementación de una animación de entrada elástica con rebote y transición al color principal de Creative Pocket. ([Issue #97](https://github.com/mariazenzano/Creative-Pocket/issues/97))

## [1.3.0]

### Nuevas funcionalidades

- Incorporación de opciones de configuración del perfil del usuario.
- Implementación del modo claro y oscuro con detección automática de la apariencia configurada en el dispositivo.
- Incorporación de una pantalla de configuración para gestionar las preferencias de apariencia.
- Implementación de opciones para consultar la política de privacidad y solicitar la eliminación de la cuenta. ([Issue #96](https://github.com/mariazenzano/Creative-Pocket/issues/96))

## [1.2.0]

### Nuevas funcionalidades

Incorporación del modo claro y oscuro con detección automática de la apariencia configurada en el dispositivo.

Creación de un sistema centralizado de temas mediante ThemeContext.

Implementación de paletas de colores independientes para los modos claro y oscuro.

Adaptación de las pantallas y componentes de la aplicación para utilizar colores dinámicos, manteniendo la identidad visual original del modo oscuro. (Issue #91)

## [1.1.3]

### Documentación

- Corrección de la consistencia entre la versión declarada en `app.json` y el historial de cambios.
- Organización y normalización del formato del CHANGELOG. ([Issue #90](https://github.com/mariazenzano/Creative-Pocket/issues/90))

## [1.1.2]

### Correcciones

- Corrección de errores en el inicio de sesión.
- Ajuste final de la configuración SHA-1 para la autenticación con Google.

## [1.1.1]

### Correcciones

- Corrección de la configuración SHA-1 para la autenticación con Google. ([Issue #89](https://github.com/mariazenzano/Creative-Pocket/issues/89))

## [1.1.0]

### Nuevas funcionalidades

- Incorporación del inicio de sesión mediante cuentas de Google utilizando Firebase Authentication. ([Issue #88](https://github.com/mariazenzano/Creative-Pocket/issues/88))

## [1.0.8]

### Documentación

- Incorporación de la memoria técnica del proyecto. ([Issue #72](https://github.com/mariazenzano/Creative-Pocket/issues/72))

## [1.0.7]

### Mejoras

- Mejora del estilo de los bordes de las tarjetas de cursos. ([Issue #71](https://github.com/mariazenzano/Creative-Pocket/issues/71))

## [1.0.6]

### Correcciones

- Ajustes del espaciado superior en las diferentes pantallas. ([Issue #79](https://github.com/mariazenzano/Creative-Pocket/issues/79))

## [1.0.5]

### Mejoras

- Ajustes de los espacios entre el perfil del usuario y las notificaciones en Inicio. ([Issue #75](https://github.com/mariazenzano/Creative-Pocket/issues/75))

## [1.0.4]

### Correcciones

- Correcciones finales para mejorar los resultados de Lighthouse. ([Issue #73](https://github.com/mariazenzano/Creative-Pocket/issues/73))

## [1.0.3]

### Mejoras

- Mejora de la vista de notificaciones. ([Issue #70](https://github.com/mariazenzano/Creative-Pocket/issues/70))

## [1.0.2]

### Mejoras

- Corrección de la alineación del botón de inicio de sesión para mantenerlo centrado en la pantalla. ([Issue #49](https://github.com/mariazenzano/Creative-Pocket/issues/49))

## [1.0.1]

### Mejoras

- Mejora de la validación del inicio de sesión, mostrando mensajes de error debajo de los campos correspondientes. ([Issue #45](https://github.com/mariazenzano/Creative-Pocket/issues/45))
