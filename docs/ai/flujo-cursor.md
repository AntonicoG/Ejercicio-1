# Flujo de trabajo con Cursor en TaskFlow
Instale "Cursor", ahora Grok Build y lo explore y probé en un back up.
## 1. Atajos de teclado clave

| Atajo | Función | Uso en TaskFlow |
| **Ctrl + L** | Chat contextual | Consultar dudas sobre un archivo concreto usando `@app.js` o `@index.html` sin salir del editor. |
| **Ctrl + K** | Edición *inline* | Modificar o generar un bloque de código concreto (ej. añadir validaciones o JSDoc a una función) viendo el *diff* antes de aceptar. |
| **Ctrl + I** | **Composer** | Realizar cambios coordinados en varios archivos a la vez (ej. añadir un elemento en `index.html` y su lógica en `app.js`). |
| **Tab** | Autocompletado inteligente | Aceptar sugerencias de código en tiempo real mientras se escribe, adaptadas al contexto del proyecto. |

## 2. Ejemplo de mejora de productividad con Composer (`Ctrl + I`)

**Tarea:** Añadir un buscador de tareas en tiempo real por título.

* **Haciéndolo a mano:**
  1. Abrir `index.html`, añadir el `<input id="task-search">` con sus clases de Tailwind y atributos de accesibilidad.
  2. Abrir `app.js`, capturar el elemento con `getElementById`, crear la variable `searchQuery`, añadir la función de normalización de texto (para ignorar tildes y mayúsculas), integrarla en `getFilteredTasks()` y añadir el `addEventListener("input", ...)`.
  3. Probar que no rompa los filtros existentes (`Todas`, `Pendientes`, `Completadas`) ni el renderizado.
  * **Tiempo estimado:** ~15–20 minutos (incluyendo revisión de clases y pruebas).

* **Usando Composer (`Ctrl + I`):**
  1. Se le pidió en un solo prompt: *"Añade un input de búsqueda por texto en `@index.html` y conéctalo en `@app.js` para filtrar tareas en tiempo real ignorando mayúsculas y tildes"*.
  2. Composer propuso los cambios en ambos archivos simultáneamente con vista *diff*.
  3. Se revisaron los cambios, se aceptaron con un clic y se probó directamente en el navegador.
  * **Tiempo real:** ~2–3 minutos.

**Conclusión:** Composer redujo el tiempo de implementación considerablemente para cambios que afectan a HTML y JavaScript de forma conjunta, evitando además errores de despiste al copiar o enlazar IDs entre archivos.