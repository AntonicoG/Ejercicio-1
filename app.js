const STORAGE_KEY = "taskflow_tasks_v1";

const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");
const template = document.getElementById("task-template");
const filterButtons = document.querySelectorAll("[data-filter]");

const statTotal = document.getElementById("stat-total");
const statPending = document.getElementById("stat-pending");
const statCompleted = document.getElementById("stat-completed");

let tasks = loadTasks();
let currentFilter = "all";
let draggedId = null;

function createTaskObject(title, priority) {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: title.trim(),
    priority,
    completed: false
  };
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function getFilteredTasks() {
  if (currentFilter === "pending") return tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  statTotal.textContent = total;
  statPending.textContent = pending;
  statCompleted.textContent = completed;
}
function applyCompletedStyles(li, textEl, isCompleted) {
  li.classList.toggle("bg-slate-100", isCompleted);
  textEl.classList.toggle("line-through", isCompleted);
  textEl.classList.toggle("text-slate-400", isCompleted);
  textEl.classList.toggle("text-slate-800", !isCompleted);
}
function updateFilterButtonsUI() {
  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === currentFilter;
    btn.setAttribute("aria-pressed", String(isActive));

    btn.classList.remove("bg-slate-100", "bg-white", "bg-blue-600", "text-white", "text-slate-700", "text-slate-800", "border-blue-600", "border-slate-300");

    if (isActive) {
      btn.classList.add("bg-blue-600", "text-white", "border-blue-600");
    } else {
      btn.classList.add("bg-white", "text-slate-700", "border-slate-300");
    }
  });
}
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
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      render();
    });

    // Drag and Drop para reordenar
    li.addEventListener("dragstart", () => {
      draggedId = task.id;
      li.classList.add("opacity-50");
    });

    li.addEventListener("dragend", () => {
      draggedId = null;
      li.classList.remove("opacity-50");
    });

    li.addEventListener("dragover", (e) => e.preventDefault());

    li.addEventListener("drop", (e) => {
      e.preventDefault();
      if (!draggedId || draggedId === task.id) return;

      const fromIndex = tasks.findIndex((t) => t.id === draggedId);
      const toIndex = tasks.findIndex((t) => t.id === task.id);
      const [moved] = tasks.splice(fromIndex, 1);
      tasks.splice(toIndex, 0, moved);

      saveTasks();
      render();
    });

    taskList.appendChild(clone);
  }

  updateFilterButtonsUI();
  updateStats();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  const newTask = createTaskObject(title, priorityInput.value);
  tasks.unshift(newTask);
  saveTasks();
  render();

  form.reset();
  priorityInput.value = "media";
  titleInput.focus();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    updateFilterButtonsUI();
    render();
  });
});

render();