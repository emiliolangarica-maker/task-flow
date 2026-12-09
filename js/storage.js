// RESTORE AND SAVE TASKS

export function saveTasks(tasks) {
  localStorage.setItem("savedTasks", JSON.stringify(tasks));
}

export function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem("savedTasks"));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch {
    console.log("Ocurrió un error al cargar tus tareas.");
    return [];
  }
}
