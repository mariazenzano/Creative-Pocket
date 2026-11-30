# Memoria técnica · Creative Pocket

**Proyecto:** Creative Pocket  
**Tecnología:** React Native · Expo · TypeScript  
**Documentación:** TDD2

Creative Pocket es una aplicación móvil de aprendizaje interactivo dirigida a estudiantes y personas interesadas en el diseño. Integra cursos, actividades, ejercicios y elementos de gamificación para acompañar el aprendizaje de distintas áreas del diseño digital.

---

## 1. Arquitectura

### 1.1. Organización de carpetas

El proyecto utiliza una estructura modular para separar las pantallas, los componentes reutilizables, los datos y la persistencia de información.

| Carpeta              | Responsabilidad                                              |
| -------------------- | ------------------------------------------------------------ |
| `src/app/`           | Pantallas y rutas de navegación mediante Expo Router.        |
| `src/components/`    | Componentes visuales reutilizables de la aplicación.         |
| `src/constants/`     | Colores, temas y configuraciones compartidas.                |
| `src/data/`          | Contenido de actividades, cursos y nodos de aprendizaje.     |
| `src/storage/`       | Funciones para guardar y recuperar información local.        |
| `src/notifications/` | Gestión de notificaciones y sus preferencias.                |
| `assets/`            | Recursos gráficos y multimedia utilizados por la aplicación. |

La separación permite mantener el código organizado, facilitar el mantenimiento y reutilizar componentes en diferentes pantallas.

### 1.2. Navegación

La navegación está implementada con Expo Router, que utiliza la estructura de archivos para definir las rutas de la aplicación.

El recorrido principal comienza con el acceso del usuario y continúa hacia el contenido de aprendizaje.

```mermaid
flowchart TD
    A["Login"] --> B["Registro"]
    B --> C["Onboarding"]
    C --> D["Inicio"]
    D --> E["Cursos"]
    D --> F["Prácticas"]
    D --> G["Ranking"]
    D --> H["Notificaciones"]
    E --> I["Actividad"]
    F --> I
    I --> J["Resultado de actividad"]
```

La navegación principal se organiza mediante cuatro secciones:

- **Inicio:** presenta el saludo, el acceso a los cursos, la racha y los retos diarios.
- **Cursos:** permite explorar los contenidos de aprendizaje.
- **Prácticas:** reúne actividades para reforzar los conocimientos.
- **Ranking:** muestra el progreso y la clasificación de los participantes.

También existen pantallas complementarias para notificaciones, actividades y cuestionarios.

### 1.3. Gestión y almacenamiento de datos

La aplicación utiliza almacenamiento local mediante AsyncStorage para conservar información del usuario y su progreso.

Las funciones de almacenamiento se encuentran separadas de las pantallas, evitando que los componentes tengan que comunicarse directamente con el sistema de persistencia.

Algunos ejemplos son:

| Archivo                       | Responsabilidad                                          |
| ----------------------------- | -------------------------------------------------------- |
| `src/storage/user.ts`         | Guardar y recuperar los datos del usuario.               |
| `src/storage/mapProgress.ts`  | Consultar y conservar el progreso de los nodos del mapa. |
| `src/storage/learningTime.ts` | Registrar y consultar el tiempo de aprendizaje semanal.  |

El flujo general de los datos es:

```mermaid
flowchart TD
    A["Pantalla"] --> B["Función de storage"]
    B --> C["AsyncStorage"]
    C --> B
    B --> D["Datos recuperados"]
    D --> A
```

De esta manera, las pantallas solicitan información a las funciones correspondientes y reciben los datos necesarios para actualizar su contenido.

---

## 2. Decisiones técnicas

Durante el desarrollo se eligieron tecnologías y estructuras que facilitan la organización, el mantenimiento y la experiencia de aprendizaje.

| Decisión                  | Alternativa                                           | ¿Por qué?                                                                                                           |
| ------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| React Native con Expo     | Desarrollo nativo independiente para Android e iOS.   | Permite desarrollar una aplicación multiplataforma utilizando una base de código compartida y herramientas de Expo. |
| TypeScript                | JavaScript sin tipado estático.                       | Facilita detectar errores relacionados con los tipos de datos y mantener un código más estructurado.                |
| Expo Router               | Gestionar manualmente toda la navegación.             | Permite organizar las rutas mediante archivos y mantener una estructura de navegación clara.                        |
| AsyncStorage              | Base de datos remota.                                 | Permite conservar información local del usuario y su progreso sin depender de una conexión permanente a internet.   |
| Componentes reutilizables | Construir cada pantalla con elementos independientes. | Evita repetir código y permite mantener una apariencia coherente entre las diferentes secciones.                    |
| React Native Reanimated   | Animaciones sin una librería especializada.           | Facilita incorporar transiciones y animaciones para mejorar la interacción con la aplicación.                       |

### 2.1. Decisiones de diseño y experiencia de usuario

Creative Pocket utiliza una interfaz inspirada en la gamificación para convertir el aprendizaje en una experiencia más dinámica.

Entre las decisiones principales se encuentran:

- Organización del contenido en áreas de aprendizaje.
- Uso de un mapa de progreso con nodos y actividades desbloqueables.
- Incorporación de retos, rachas y puntos de experiencia.
- Animaciones y microinteracciones para acompañar las acciones del usuario.
- Componentes visuales reutilizables para mantener la consistencia de la interfaz.
- Registro del tiempo de aprendizaje para visualizar la actividad semanal.

Estas decisiones buscan facilitar la exploración de los contenidos y ofrecer retroalimentación sobre el progreso del usuario.

---

## 3. Pruebas y validación

### 3.1. Dispositivos y recorridos

Durante el desarrollo se realizaron revisiones funcionales y visuales de las diferentes secciones de la aplicación.

| Dispositivo o entorno      | Recorrido o elemento revisado                            | Resultado                                                |
| -------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| Android · Samsung A57      | Revisión visual de la sección Cursos y sus contenedores. | Se identificaron mejoras en el redondeado de los bordes. |
| Entorno de desarrollo Expo | Navegación entre Inicio, Cursos, Prácticas y Ranking.    | Revisión funcional de las secciones principales.         |
| Entorno de desarrollo Expo | Acceso a actividades y cuestionarios.                    | Revisión de las pantallas de aprendizaje.                |

### 3.2. Auditorías de Lighthouse

Se realizaron auditorías de Lighthouse para evaluar accesibilidad, buenas prácticas y SEO en las diferentes pantallas.

Pantalla Accesibilidad Best Practices SEO
Inicio 100 96 100
Cursos 96 100 100
Prácticas 100 96 100
Ranking 100 100 100
Notificaciones 100 100 100
Lecciones 100 100 100
Quiz 95 100 100

Los resultados muestran un buen nivel general en las auditorías realizadas. Los aspectos con puntuaciones inferiores a 100 representan oportunidades de mejora para futuras iteraciones.

### 3.3. Mejoras identificadas durante las revisiones

Las revisiones de interfaz permitieron identificar aspectos que necesitaban ajustes:

| Elemento            | Mejora realizada o identificada                                                |
| ------------------- | ------------------------------------------------------------------------------ |
| Espaciado superior  | Mejorar la separación entre el contenido y el borde superior de las pantallas. |
| Degradado de Inicio | Ajustar la posición del brillo para conservar la composición del fondo.        |
| Bordes de Cursos    | Mejorar la uniformidad y el redondeado de los contenedores.                    |

Estas revisiones permitieron convertir observaciones visuales en mejoras concretas de la interfaz.

### 3.4. Accesibilidad y buenas prácticas

La accesibilidad y las buenas prácticas forman parte del proceso de revisión de Creative Pocket.

Se consideran aspectos como:

- Contraste y legibilidad de los textos.
- Tamaño y claridad de los elementos interactivos.
- Organización y consistencia de los componentes.
- Navegación comprensible entre las diferentes secciones.
- Uso de etiquetas y descripciones para los elementos de interfaz.

Las auditorías de Lighthouse sirven como referencia para identificar aspectos que pueden mejorarse en futuras versiones.

---

## 4. Conclusión

El desarrollo de Creative Pocket se organizó mediante una arquitectura modular basada en React Native, Expo y TypeScript.

La separación entre pantallas, componentes, datos y almacenamiento permitió construir una aplicación escalable y facilitar la incorporación progresiva de nuevas funcionalidades.

Las decisiones técnicas y visuales se orientaron a ofrecer una experiencia de aprendizaje interactiva, organizada y coherente. Las pruebas funcionales y las auditorías permitieron identificar oportunidades de mejora y validar diferentes aspectos de la aplicación.

La memoria técnica documenta no solamente las tecnologías utilizadas, sino también los criterios que guiaron el desarrollo y las razones detrás de las decisiones tomadas.
