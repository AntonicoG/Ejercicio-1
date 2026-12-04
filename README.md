# TaskFlow

Aplicación web de gestión de tareas desarrollada con **HTML5 semántico**, **Tailwind CSS** y **JavaScript**, con persistencia local en el navegador mediante `LocalStorage`, filtros de estado, prioridades, reordenación por *drag and drop*, accesibilidad con teclado/ARIA y despliegue automático en **Vercel**.

## Demo en vivo
- **URL de despliegue:** `https://ejercicio1apptareas.vercel.app/`
- **Repositorio:** `https://github.com/AntonicoG/TaskFlow-App`

## Nuevas Funcionalidades V2.0: Validaciones y reglas de negocio
Al crear o editar una tarea en **TaskFlow**, se aplican las siguientes validaciones obligatorias:

- **Título no vacío:** El título (una vez eliminados los espacios al inicio y al final con `.trim()`) no puede estar vacío.
- **Longitud máxima:** El título no puede superar los **100 caracteres**.
- **Título único:** No se permite repetir un título ya existente, sin distinguir entre mayúsculas y minúsculas (por ejemplo, `Revisar` y `revisar` se consideran iguales).
- **Prioridad válida:** La prioridad debe ser exactamente uno de estos tres valores: `"baja"`, `"media"` o `"alta"`.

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
└── docs/ai         # Documentación: comparativas, flujos de trabajo, prompts y reflexiones sobre el uso de IAs como Claude, ChatGPT y Cursor en el proyecto 
