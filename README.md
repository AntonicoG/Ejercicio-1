# TaskFlow (V3)

Aplicación web de gestión de tareas desarrollada con **HTML5 semántico**, **Tailwind CSS** y **JavaScript (ES6 Modules)** en el frontend, conectada a una **API REST en Node.js y Express** en el backend. Incluye modo claro/oscuro, estadísticas avanzadas con porcentaje de completado, filtros de estado, prioridades, reordenación por *drag and drop* y accesibilidad con teclado/ARIA.

## Demo en vivo
- **URL de despliegue:** `https://ejercicio1apptareas.vercel.app/`
- **Repositorio:** `https://github.com/AntonicoG/TaskFlow-App`

## Novedades de la V3
- **Migración a Backend REST (Node.js + Express):** Sustitución de `LocalStorage` por una API REST modular en `server/` con endpoints bajo `/api/v1/tasks` (`GET`, `POST`, `DELETE`), validación estricta de reglas de negocio (título no vacío, máximo 100 caracteres, unicidad sin distinción de mayúsculas y prioridades `"baja"`, `"media"`, `"alta"`), variables de entorno con `dotenv` y middleware global de manejo de errores.
- **Cliente HTTP asíncrono:** Conexión desde el frontend mediante `fetch` (`server/src/api/client.js`) con gestión explícita de estados de **carga**, **éxito** y **error** en la interfaz.
- **Modo claro / oscuro:** Botón en la cabecera para alternar entre tema claro y oscuro, con detección automática de la preferencia del sistema (`prefers-color-scheme`) y guardado de la elección del usuario.
- **Panel de estadísticas mejorado:** Incorporación del **porcentaje de tareas completadas** junto con una barra de progreso dinámica en tiempo real.
- **Rediseño de cabecera e identidad visual:** Logotipo personalizado con las iniciales **TF** y un icono de *check* integrado, título **TaskFlow** ampliado, descripción breve de la aplicación y firma de autoría (`by: Antonio G.`).

## Funcionalidades principales
- **Creación y validación de tareas:** Formulario con validación en cliente y servidor, selección de prioridad (*Baja*, *Media*, *Alta*) y retorno automático del foco al campo de texto.
- **Completar y eliminar tareas:** Marcar tareas como completadas (con tachado y cambio visual) o eliminarlas sincronizando con el servidor.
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
- **Estadísticas en tiempo real:** Contadores de tareas totales, pendientes, completadas y porcentaje de progreso.
- **Reordenación (*Drag and Drop*):** Permite arrastrar y soltar tareas para cambiar su orden en la lista.
- **Diseño responsive y accesibilidad:** Adaptado a móvil y escritorio con Flexbox/utilidades de Tailwind, navegación por teclado (`:focus-visible`), etiquetas `<label>` y atributos `aria-*`.

## Estructura del proyecto
```text
├── index.html                  # Estructura semántica, cabecera, modo oscuro y plantilla
├── app.js                      # Lógica de UI, estados de red, filtros, estadísticas y drag & drop
├── README.md                   # Documentación del proyecto
└── server/                     # Backend Node.js + Express
    ├── .env                    # Variables de entorno (PORT, NODE_ENV)
    ├── package.json            # Dependencias y scripts del servidor
    └── src/
        ├── index.js            # Punto de entrada de Express y middleware de errores
        ├── api/
        │   └── client.js       # Cliente HTTP (fetch) consumido por el frontend
        ├── config/
        │   └── env.js          # Carga y validación de variables de entorno
        ├── controllers/
        │   └── task.controller.js
        ├── routes/
        │   └── task.routes.js
        └── services/
            └── task.service.js
```

## Cómo ejecutarlo en local
1. **Arrancar el backend:**
   ```bash
   cd server
   npm install
   npm run dev
   ```
   El servidor quedará escuchando en `http://localhost:3000`.
2. **Abrir el frontend:**
   Abre `index.html` mediante un servidor HTTP local (por ejemplo, la extensión **Live Server** en VS Code) para cargar los módulos ES6 correctamente.
├── index.html      # Estructura semántica, formulario, panel de estadísticas y plantilla
├── app.js          # Lógica de estado, LocalStorage, filtros, estadísticas y drag and drop
└── README.md       # Documentación del proyecto
└── docs/ai         # Documentación: comparativas, flujos de trabajo, prompts y reflexiones sobre el uso de IAs como Claude, ChatGPT y Cursor en el proyecto 
