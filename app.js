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
    if (task.completed) li.classList.add("completed");

    checkbox.checked = task.completed;
    textEl.textContent = task.title;
    badgeEl.textContent = `Prioridad: ${task.priority}`;
    deleteBtn.setAttribute("aria-label", `Eliminar tarea "${task.title}"`);

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      render();
    });

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      render();
    });

    // Drag and Drop para reordenar
    li.addEventListener("dragstart", () => {
      draggedId = task.id;
      li.classList.add("dragging");
    });

    li.addEventListener("dragend", () => {
      draggedId = null;
      li.classList.remove("dragging");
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
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    render();
  });
});

render();