# TaskFlow

Aplicación web de gestión de tareas desarrollada con **HTML5 semántico**, **Tailwind CSS** y **JavaScript**, con persistencia local en el navegador mediante `LocalStorage`, filtros de estado, prioridades, reordenación por *drag and drop*, accesibilidad con teclado/ARIA y despliegue automático en **Vercel**.

## Demo en vivo
- **URL de despliegue:** `https://ejercicio1apptareas.vercel.app/`
- **Repositorio:** `https://github.com/AntonicoG/TaskFlow-App`

## Funcionalidades implementadas
- **Creación de tareas con ID único:** Formulario con validación básica, selección de prioridad (*Baja*, *Media*, *Alta*) y retorno automático del foco al campo de texto.
- **Completar y eliminar tareas:** Marcar tareas como completadas (con tachado y cambio visual) o eliminarlas de forma inmediata.
- **Filtros dinámicos:** Visualización de **Todas**, **Pendientes** o **Completadas**, con indicación visual y de estado (`aria-pressed`) del filtro activo.
- **Estadísticas en tiempo real:** Panel lateral con contadores actualizados de tareas totales, pendientes y completadas.
- **Persistencia en `LocalStorage`:** Las tareas y su orden se conservan automáticamente al recargar o cerrar el navegador.
- **Reordenación (*Drag and Drop*):** Permite arrastrar y soltar tareas para cambiar su orden en la lista.
- **Diseño responsive y accesibilidad:** Adaptado a móvil y escritorio con Flexbox/utilidades de Tailwind, navegación por teclado (`:focus-visible`), etiquetas `<label>` y atributos `aria-*`.

## Estructura del proyecto
├── index.html      # Estructura semántica, formulario, panel de estadísticas y plantilla
├── app.js          # Lógica de estado, LocalStorage, filtros, estadísticas y drag and drop
└── README.md       # Documentación del proyecto