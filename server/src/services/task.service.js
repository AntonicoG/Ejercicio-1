const VALID_PRIORITIES = ['baja', 'media', 'alta'];

// Persistencia simulada en memoria
let tasks = [];
let nextId = 1;

function validarYLimpiarDatos(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('VALIDATION_ERROR: Datos de tarea no válidos');
  }

  if (typeof data.title !== 'string') {
    throw new Error('VALIDATION_ERROR: El título es obligatorio');
  }

  const tituloLimpio = data.title.trim();

  if (tituloLimpio.length === 0) {
    throw new Error('VALIDATION_ERROR: El título no puede estar vacío');
  }

  if (tituloLimpio.length > 100) {
    throw new Error('VALIDATION_ERROR: El título no puede superar los 100 caracteres');
  }

  const tituloRepetido = tasks.some(
    (tarea) => tarea.title.toLowerCase() === tituloLimpio.toLowerCase()
  );

  if (tituloRepetido) {
    throw new Error('VALIDATION_ERROR: Ya existe una tarea con ese título');
  }

  const prioridad =
    typeof data.priority === 'string' ? data.priority.trim().toLowerCase() : '';

  if (!VALID_PRIORITIES.includes(prioridad)) {
    throw new Error(
      'VALIDATION_ERROR: La prioridad debe ser "baja", "media" o "alta"'
    );
  }

  return {
    title: tituloLimpio,
    priority: prioridad,
    completed: Boolean(data.completed),
  };
}

function obtenerTodas() {
  return tasks;
}

function crearTarea(data) {
  const datosValidados = validarYLimpiarDatos(data);

  const nuevaTarea = {
    id: String(nextId++),
    title: datosValidados.title,
    priority: datosValidados.priority,
    completed: datosValidados.completed,
    createdAt: new Date().toISOString(),
  };

  tasks.push(nuevaTarea);
  return nuevaTarea;
}

function eliminarTarea(id) {
  const indice = tasks.findIndex((tarea) => tarea.id === String(id));

  if (indice === -1) {
    throw new Error('NOT_FOUND');
  }

  const [eliminada] = tasks.splice(indice, 1);
  return eliminada;
}

module.exports = {
  obtenerTodas,
  crearTarea,
  eliminarTarea,
};