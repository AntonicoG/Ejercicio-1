## 1. Explicación de conceptos
Ejemplo que propuse:
"Explícame qué es LocalStorage, cómo funciona JSON.stringify/parse y qué limitaciones tiene en una app como TaskFlow. Usa un ejemplo sencillo."

*ChatGPT*|
ChatGPT explica LocalStorage como almacén clave-valor persistente, muestra JSON.stringify() y JSON.parse() con un objeto de ejemplo de TaskFlow y resume los límites en una tabla clara (solo texto, sin sincronización, etc.).

*Claude*|
Claude hace hincapié en el fallo real al guardar objetos sin JSON.stringify ("[object Object]"), añade qué ocurre con tipos especiales en JSON (Date, NaN/Infinity, Set/Map) y explica la importancia de versionar la clave (_v1, _v2) ante futuros cambios en la estructura de las tareas.

## 2. Detección de errores
Ejemplo que propuse:
"Busca errores en esta app de un taskflow hecha en javascript:"
A ambos les pase el app.js para ver que opinaban y que errores me sacaban, si ambos coincidian en lo mismo o no, y como lo explicaba cada uno.

*ChatGPT*|
ChatGPT estructura la revisión con una puntuación por apartados (8/10 general) y señala primero la falta de validación de Array.isArray(data) en loadTasks(), el problema de índices en Drag & Drop con filtros activos y la falta de try/catch en saveTasks().

*Claude*|
Claude ordena los hallazgos por impacto real en el comportamiento de la aplicación (errores reales, problemas de UX/filtros/foco y detalles menores). Destaca casos muy concretos como que splice(-1, 1) borra el último elemento si findIndex devuelve -1, que saveTasks() antes de render() puede dejar estados desincronizados si falla setItem, y que reordenar con filtros activos altera posiciones ocultas.

*Coindicendias:* Ambos destacan positivamente el uso de textContent frente a innerHTML para evitar XSS y recomiendan validar entradas y usar defer o comprobar elementos del DOM.

## 3. Generación de funciones
Ejemplo que propuse:
"Crea una función en JavaScript para TaskFlow que busque tareas por texto en el título ignorando mayúsculas y tildes, y devuelva el array filtrado"
Diferencias y análisis:

*ChatGPT*|
ChatGPT crea searchTasks(searchText) aplicando .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") dentro de la propia función y repite esa misma normalización dentro de getFilteredTasks() al combinar búsqueda con filtros.

function searchTasks(searchText) {
  const normalizedSearch = searchText
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return tasks.filter((task) => {
    const normalizedTitle = task.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return normalizedTitle.includes(normalizedSearch);
  });
}

*Claude*|
Claude separa la lógica en una función auxiliar reutilizable normalizeText(str) (protegiendo con String(str ?? "") y .trim()) y la reutiliza tanto en searchTasks(tasks, query) como en getFilteredTasks(), evitando duplicar código y devolviendo un nuevo array sin mutar el original.

function normalizeText(str) {
  return String(str ?? "")
    .normalize("NFD")                  // separa letras y diacríticos
    .replace(/[\u0300-\u036f]/g, "")   // elimina los diacríticos (tildes, diéresis...)
    .toLowerCase()
    .trim();
}

function searchTasks(tasks, query) {
  const q = normalizeText(query);
  if (!q) return tasks;                // sin texto de búsqueda: devuelve todo
  return tasks.filter((task) => normalizeText(task.title).includes(q));
}

## 4. Conclusiones.
- Resumen final: ChatGPT resulta muy ágil para obtener explicaciones estructuradas y soluciones rápidas, mientras que Claude aporta un análisis más exhaustivo. Creo que utilizando ambos podría pulir mucho más mi código y aprender.

Comparativa:
**Claridad** 
*ChatGPT*| Muy visual y fácil de leer gracias a las secciones puntuadas y tablas de ejemplos e incluso puntuación dando 8/10 al código. 
*Claude*| Muy claro al separar fallos reales, problemas de comportamiento y matices de UX/accesibilidad.
**Precisión del código** 
*ChatGPT*| Soluciones directas y funcionales; buena detección de los puntos críticos principales. 
*Claude*| Enfoque más defensivo y modular (ej. `normalizeText`, control de `-1` en `splice`, tipos en JSON).
 **Velocidad** 
 *ChatGPT*| Respuesta ágil y directa para resolver dudas o generar funciones rápido. Además genero la respuesta unos segundos antes.
 *Claude*| Respuesta algo más extensa por incluir casos borde y recomendaciones extra. |