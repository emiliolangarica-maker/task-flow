// RESTORE AND SAVE TASKS

export function saveTasks(tasks) {
  localStorage.setItem("savedTasks", JSON.stringify(tasks));
}

export function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("savedTasks")) || [];
  } catch (error) {
    console.log("Ocurrió un error al cargar tus tareas.");
    return [];
  }
}
