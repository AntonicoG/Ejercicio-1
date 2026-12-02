const STORAGE_KEY = "taskflow_tasks_v1";
const MAX_TITLE_LENGTH = 100;
const VALID_PRIORITIES = ["baja", "media", "alta"];
const ACTIVE_FILTER_CLASSES = ["bg-blue-600", "text-white", "border-blue-600"];
const INACTIVE_FILTER_CLASSES = ["bg-white", "text-slate-700", "border-slate-300"];
const FILTER_STATE_CLASSES = [
  "bg-slate-100",
  "bg-white",
  "bg-blue-600",
  "text-white",
  "text-slate-700",
  "text-slate-800",
  "border-blue-600",
  "border-slate-300"
];

const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
const formError = document.getElementById("form-error");
const taskList = document.getElementById("task-list");
const template = document.getElementById("task-template");
const filterButtons = document.querySelectorAll("[data-filter]");

const statTotal = document.getElementById("stat-total");
const statPending = document.getElementById("stat-pending");
const statCompleted = document.getElementById("stat-completed");

/**
 * @typedef {Object} Task
 * @property {string} id - Identificador único.
 * @property {string} title - Título visible de la tarea.
 * @property {"baja" | "media" | "alta"} priority - Prioridad permitida.
 * @property {boolean} completed - Indica si la tarea está completada.
 */

let tasks = loadTasks();
let currentFilter = "all";
let draggedId = null;

/**
 * Genera un identificador único para una tarea.
 * @returns {string} UUID del navegador o un id basado en la fecha.
 */
function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Indica si la prioridad es uno de los valores permitidos.
 * @param {string} priority - Valor a comprobar.
 * @returns {boolean} `true` si es "baja", "media" o "alta".
 */
function isValidPriority(priority) {
  return VALID_PRIORITIES.includes(priority);
}

/**
 * Normaliza un título para compararlo sin espacios sobrantes ni diferencias de mayúsculas.
 * @param {string} title - Título original.
 * @returns {string} Título recortado y en minúsculas.
 */
function normalizeTitle(title) {
  return title.trim().toLocaleLowerCase("es");
}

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

  if (isDuplicateTitle(trimmed)) {
    return { ok: false, field: "title", message: "Ya existe una tarea con ese título." };
  }

  if (!isValidPriority(priority)) {
    return {
      ok: false,
      field: "priority",
      message: 'La prioridad debe ser "baja", "media" o "alta".'
    };
  }

  return { ok: true, title: trimmed, priority };
}

/**
 * Crea el objeto de una tarea a partir de datos ya validados.
 * @param {string} title - Título recortado, único y de 100 caracteres como máximo.
 * @param {"baja" | "media" | "alta"} priority - Prioridad permitida.
 * @returns {Task} Tarea nueva, pendiente de completar.
 */
function createTaskObject(title, priority) {
  return {
    id: createId(),
    title,
    priority,
    completed: false
  };
}

/**
 * Conserva solo las tareas guardadas que cumplen las reglas de título y prioridad.
 * @param {unknown} rawTasks - Valor leído de LocalStorage.
 * @returns {Task[]} Lista saneada, sin títulos vacíos, repetidos, demasiado largos ni prioridades inválidas.
 */
function sanitizeStoredTasks(rawTasks) {
  if (!Array.isArray(rawTasks)) return [];

  const seenTitles = new Set();
  const clean = [];

  for (const item of rawTasks) {
    if (!item || typeof item !== "object") continue;

    const title = "title" in item && typeof item.title === "string" ? item.title.trim() : "";
    const priority = "priority" in item && typeof item.priority === "string" ? item.priority : "";
    const id = "id" in item && typeof item.id === "string" ? item.id : "";
    const completed = "completed" in item ? Boolean(item.completed) : false;

    if (!title || title.length > MAX_TITLE_LENGTH || !isValidPriority(priority)) continue;

    const key = normalizeTitle(title);
    if (seenTitles.has(key)) continue;
    seenTitles.add(key);

    clean.push({
      id: id || createId(),
      title,
      priority,
      completed
    });
  }

  return clean;
}

/**
 * Guarda el array de tareas en LocalStorage.
 * @returns {void}
 */
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Lee las tareas de LocalStorage y descarta las que no pasan la validación.
 * @returns {Task[]} Tareas persistidas y válidas. Un array vacío si no hay datos o el JSON es ilegible.
 */
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    const clean = sanitizeStoredTasks(parsed);

    if (JSON.stringify(parsed) !== JSON.stringify(clean)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    }

    return clean;
  } catch {
    return [];
  }
}

/**
 * Devuelve las tareas visibles según el filtro activo.
 * @returns {Task[]} Todas las tareas, solo las pendientes o solo las completadas.
 */
function getFilteredTasks() {
  if (currentFilter === "pending") return tasks.filter((task) => !task.completed);
  if (currentFilter === "completed") return tasks.filter((task) => task.completed);
  return tasks;
}

/**
 * Actualiza los contadores de total, pendientes y completadas.
 * @returns {void}
 */
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  statTotal.textContent = String(total);
  statPending.textContent = String(pending);
  statCompleted.textContent = String(completed);
}

/**
 * Aplica o retira el estilo visual de una tarea completada.
 * @param {HTMLElement} li - Elemento de la lista.
 * @param {HTMLElement} textEl - Nodo que muestra el título.
 * @param {boolean} isCompleted - Estado completado de la tarea.
 * @returns {void}
 */
function applyCompletedStyles(li, textEl, isCompleted) {
  li.classList.toggle("bg-slate-100", isCompleted);
  textEl.classList.toggle("line-through", isCompleted);
  textEl.classList.toggle("text-slate-400", isCompleted);
  textEl.classList.toggle("text-slate-800", !isCompleted);
}

/**
 * Marca el botón del filtro activo y actualiza su estado accesible.
 * @returns {void}
 */
function updateFilterButtonsUI() {
  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === currentFilter;
    btn.setAttribute("aria-pressed", String(isActive));
    btn.classList.remove(...FILTER_STATE_CLASSES);
    btn.classList.add(...(isActive ? ACTIVE_FILTER_CLASSES : INACTIVE_FILTER_CLASSES));
  });
}

/**
 * Mueve una tarea a la posición de otra, guarda el orden y vuelve a pintar la lista.
 * @param {string | null} fromId - Id de la tarea arrastrada.
 * @param {string} toId - Id de la tarea sobre la que se suelta.
 * @returns {void}
 */
function reorderTasks(fromId, toId) {
  if (!fromId || fromId === toId) return;

  const fromIndex = tasks.findIndex((task) => task.id === fromId);
  const toIndex = tasks.findIndex((task) => task.id === toId);
  if (fromIndex === -1 || toIndex === -1) return;

  const [moved] = tasks.splice(fromIndex, 1);
  tasks.splice(toIndex, 0, moved);
  saveTasks();
  render();
}

/**
 * Enlaza completar, eliminar y reordenar sobre un elemento de la lista.
 * @param {HTMLLIElement} li - Elemento de la tarea.
 * @param {Task} task - Datos de la tarea.
 * @param {HTMLInputElement} checkbox - Casilla de completada.
 * @param {HTMLElement} textEl - Nodo del título.
 * @param {HTMLButtonElement} deleteBtn - Botón de eliminar.
 * @returns {void}
 */
function bindTaskItem(li, task, checkbox, textEl, deleteBtn) {
  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    saveTasks();

    if (currentFilter === "all") {
      applyCompletedStyles(li, textEl, task.completed);
      updateStats();
    } else {
      render();
    }
  });

  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((item) => item.id !== task.id);
    saveTasks();
    render();
  });

  li.addEventListener("dragstart", () => {
    draggedId = task.id;
    li.classList.add("opacity-50");
  });

  li.addEventListener("dragend", () => {
    draggedId = null;
    li.classList.remove("opacity-50");
  });

  li.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  li.addEventListener("drop", (event) => {
    event.preventDefault();
    reorderTasks(draggedId, task.id);
  });
}

/**
 * Vacía la lista y pinta las tareas que corresponden al filtro activo.
 * @returns {void}
 */
function render() {
  taskList.innerHTML = "";
  const visibleTasks = getFilteredTasks();

  for (const task of visibleTasks) {
    const clone = template.content.cloneNode(true);
    const li = clone.querySelector(".task-item");
    const checkbox = clone.querySelector(".toggle-task");
    const textEl = clone.querySelector(".task-text");
    const badgeEl = clone.querySelector(".task-badge");
    const deleteBtn = clone.querySelector(".delete-btn");

    li.dataset.id = task.id;
    checkbox.checked = task.completed;
    textEl.textContent = task.title;
    badgeEl.textContent = `Prioridad: ${task.priority}`;
    deleteBtn.setAttribute("aria-label", `Eliminar tarea "${task.title}"`);

    applyCompletedStyles(li, textEl, task.completed);
    bindTaskItem(li, task, checkbox, textEl, deleteBtn);
    taskList.appendChild(clone);
  }

  updateFilterButtonsUI();
  updateStats();
}

/**
 * Muestra un error de validación, o lo oculta si el mensaje está vacío.
 * @param {string} [message=""] - Texto del aviso.
 * @param {"title" | "priority"} [field] - Campo que recibe el foco y `aria-invalid`.
 * @returns {void}
 */
function setFormError(message = "", field) {
  formError.textContent = message;
  const hasError = message.length > 0;
  formError.classList.toggle("hidden", !hasError);

  titleInput.removeAttribute("aria-invalid");
  priorityInput.removeAttribute("aria-invalid");

  if (!hasError || !field) return;

  const input = field === "priority" ? priorityInput : titleInput;
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

/**
 * Crea una tarea si el formulario es válido y deja el formulario listo para la siguiente.
 * @param {SubmitEvent} event - Envío del formulario.
 * @returns {void}
 */
function handleSubmit(event) {
  event.preventDefault();

  const validation = validateTaskInput(titleInput.value, priorityInput.value);
  if (!validation.ok) {
    setFormError(validation.message, validation.field);
    return;
  }

  setFormError("");
  tasks.unshift(createTaskObject(validation.title, validation.priority));
  saveTasks();
  render();

  form.reset();
  priorityInput.value = "media";
  titleInput.focus();
}

/**
 * Cambia el filtro activo y vuelve a pintar la lista.
 * @param {string} filter - "all", "pending" o "completed".
 * @returns {void}
 */
function setFilter(filter) {
  if (filter !== "all" && filter !== "pending" && filter !== "completed") return;
  currentFilter = filter;
  render();
}

form.addEventListener("submit", handleSubmit);

titleInput.addEventListener("input", () => {
  if (formError.textContent) setFormError("");
});

priorityInput.addEventListener("change", () => {
  if (formError.textContent) setFormError("");
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.filter);
  });
});

render();
