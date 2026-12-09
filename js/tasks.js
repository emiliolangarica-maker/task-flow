import {
  newTaskInput,
  taskList,
  pendingFilterButton,
  allFilterButton,
  completedFilterButton,
  taskCountLabel,
} from "./dom.js";
import { appState } from "./state.js";
import { saveTasks } from "./storage.js";

// TASKS RENDERING

export function renderTask(task) {
  const taskCheckBox = document.createElement("input");
  taskCheckBox.type = "checkbox";

  const taskElement = document.createElement("p");
  taskList.appendChild(taskElement);

  const taskText = document.createElement("span");
  taskText.textContent = task.name;

  taskElement.appendChild(taskText);

  taskCheckBox.checked = task.completed;
  taskElement.prepend(taskCheckBox);

  updateTaskStyle(taskElement, task);

  const deleteTaskButton = document.createElement("button");
  deleteTaskButton.classList.add("delete-task");
  deleteTaskButton.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg"
        width="18" height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="M3 6h18"/>
        <path d="M8 6V4h8v2"/>
        <path d="M19 6l-1 14H6L5 6"/>
        <path d="M10 11v6"/>
        <path d="M14 11v6"/>
    </svg>
`;

  deleteTaskButton.addEventListener("click", (event) => {
    deleteTask(event, taskElement, task);
  });

  taskElement.appendChild(deleteTaskButton);

  taskElement.addEventListener("click", () => {
    toggleTask(taskElement, task, taskCheckBox);
  });
}

function updateTaskStyle(taskElement, task) {
  taskElement.classList.toggle("completed", task.completed);
}

// TASKS OPERATIONS

export function addTask(event) {
  event.preventDefault();

  if (newTaskInput.value.trim() === "") {
    return;
  }

  const newTask = {
    name: newTaskInput.value.trim(),
    completed: false,
  };

  appState.tasks.push(newTask);
  renderTask(newTask);
  saveTasksAndRefreshUI();
  newTaskInput.value = "";
}

function deleteTask(event, taskElement, task) {
  event.stopPropagation();
  taskElement.remove();
  const taskIndex = appState.tasks.indexOf(task);
  appState.tasks.splice(taskIndex, 1);
  saveTasksAndRefreshUI();
}

function toggleTask(taskElement, task, taskCheckBox) {
  task.completed = !task.completed;
  updateTaskStyle(taskElement, task);
  taskCheckBox.checked = task.completed;
  saveTasksAndRefreshUI();
}

// TASKS FILTERING

export function applyTaskFilter() {
  const taskElements = taskList.querySelectorAll("p");

  taskElements.forEach(function (taskElement) {
    if (
      (appState.activeFilter === "pending" &&
        taskElement.classList.contains("completed")) ||
      (appState.activeFilter === "completed" &&
        !taskElement.classList.contains("completed"))
    ) {
      taskElement.style.display = "none";
    } else {
      taskElement.style.display = "flex";
    }
  });
}

export function setActiveFilter(newFilter) {
  appState.activeFilter = newFilter;
  const filterButtons = {
    completed: completedFilterButton,
    all: allFilterButton,
    pending: pendingFilterButton,
  };
  Object.values(filterButtons).forEach((button) =>
    button.classList.remove("active-filter"),
  );
  filterButtons[newFilter].classList.add("active-filter");
  applyTaskFilter();
}

// TASK SYNCHRONIZATION

export function updateTaskCount() {
  const totalTasks = appState.tasks.length;
  const completedTasks = appState.tasks.filter((task) => task.completed).length;

  if (totalTasks === 0) {
    taskCountLabel.textContent = "No tienes tareas pendientes";
  } else if (totalTasks === 1) {
    taskCountLabel.textContent = `${completedTasks} de ${totalTasks} completada`;
  } else {
    taskCountLabel.textContent = `${completedTasks} de ${totalTasks} completadas`;
  }
}

function saveTasksAndRefreshUI() {
  saveTasks(appState.tasks);
  updateTaskCount();
  applyTaskFilter();
}
