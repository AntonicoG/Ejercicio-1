# Prompts, refactorización y servidores MCP en TaskFlow
Para esto quise poner a prueba al recién instalado Cursor, usandolo en algunas cosas.

## 1. Prompts con roles
### Prompt con definición de rol
> *"Actúa como un desarrollador senior especialista en JavaScript. Explícame cómo funciona updateFilterButtonsUI en app.js"*
Respondió:
"updateFilterButtonsUI marca visualmente cuál de los tres filtros está activo y lo anuncia a los lectores de pantalla. No filtra las tareas: solo actualiza el aspecto de los botones Todas, Pendientes y Completadas según el valor de currentFilter.
Etc etc"
Explicando todo paso a paso y con detalle

## 2. Refactorización y JSDoc
- Añadí Validaciones: evitando títulos repetidos o demasiado largos (ej. máximo 100 caracteres) y validando que priority sea "baja", "media" o "alta".
- Mejora de las validaciones y añadir documentación JSDoc y comentarios estándar encima de cada función. 
*Demostración algo de código de ejemplo:*
/**
 * Comprueba si ya existe una tarea con el mismo título.
 * @param {string} title - Título a buscar.
 * @returns {boolean} `true` si hay otra tarea equivalente.
 */
function isDuplicateTitle(title) {
  const normalized = normalizeTitle(title);
  return tasks.some((task) => normalizeTitle(task.title) === normalized);
}

/**
 * Valida el título y la prioridad antes de crear una tarea.
 * Rechaza títulos vacíos, repetidos o de más de 100 caracteres, y prioridades distintas de "baja", "media" o "alta".
 * @param {string} title - Título introducido en el formulario.
 * @param {string} priority - Prioridad seleccionada.
 * @returns {{ ok: true, title: string, priority: "baja" | "media" | "alta" } | { ok: false, message: string, field: "title" | "priority" }} Resultado de la validación.
 */
function validateTaskInput(title, priority) {
  const trimmed = typeof title === "string" ? title.trim() : "";

  if (!trimmed) {
    return { ok: false, field: "title", message: "El título no puede estar vacío." };
  }

  if (trimmed.length > MAX_TITLE_LENGTH) {
    return {
      ok: false,
      field: "title",
      message: `El título no puede superar los ${MAX_TITLE_LENGTH} caracteres.`
    };
  }
}
## 3. Configuración de servidor MCP

Se configuró un servidor **MCP (Model Context Protocol)** de sistema de archivos para conectar el asistente directamente con la carpeta del proyecto `taskflow`.

### Archivo `.cursor/mcp.json`
{
  "mcpServers": {
    "filesystem": {
      "command": "C:\\Program Files\\nodejs\\npx.cmd",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:/Users/Usuario/Desktop/ASIR/01 PRACTICAS"
      ]
    }
  }
}