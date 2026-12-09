const newTaskInput = document.getElementById("new-task-input");
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const taskCountLabel = document.getElementById("task-count");

const completedFilterButton = document.getElementById("filter-completed");
const allFilterButton = document.getElementById("filter-all");
const pendingFilterButton = document.getElementById("filter-pending");

const stopwatchFilterButton = document.getElementById("filter-stopwatch");
const timerFilterButton = document.getElementById("filter-timer");
const stopwatch = document.getElementById("stopwatch");
const timer = document.getElementById("timer");

const stopwatchDisplay = document.getElementById("stopwatch-display");
const resetStopwatchButton = document.getElementById("reset-stopwatch");

const timerDisplay = document.getElementById("timer-display");
const timerMinutesInput = document.getElementById("timer-minutes");
const resetTimerButton = document.getElementById("reset-timer");
const timerInputContainer = document.getElementById("timer-input-container");

const timerForm = document.getElementById("timer-form");
const stopwatchForm = document.getElementById("stopwatch-form");

const timerPlayIcon = document.getElementById("timer-play-icon");
const timerPauseIcon = document.getElementById("timer-pause-icon");

const stopwatchPlayIcon = document.getElementById("stopwatch-play-icon");
const stopwatchPauseIcon = document.getElementById("stopwatch-pause-icon");

const timerProgress = document.getElementById("timer-progress");

// APPLICATION STATE

let activeFilter = "pending";
let tasks = loadTasks();

let elapsedSeconds = 0;
let stopwatchIntervalId = null;

let remainingSeconds = 0;
let timerIntervalId = null;

// RESTORE AND SAVE TASKS

function saveTasks() {
  localStorage.setItem("savedTasks", JSON.stringify(tasks));
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("savedTasks")) || [];
  } catch (error) {
    console.log("Ocurrió un error al cargar tus tareas.");
    return [];
  }
}

// TASKS

function saveAndUpdateTaskUI() {
  saveTasks();
  updateTaskCount();
  applyTaskFilter();
}

function renderTask(task) {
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

function toggleTask(taskElement, task, taskCheckBox) {
  task.completed = !task.completed;
  updateTaskStyle(taskElement, task);
  taskCheckBox.checked = task.completed;
  saveAndUpdateTaskUI();
}

function updateTaskStyle(taskElement, task) {
  taskElement.classList.toggle("completed", task.completed);
}

function deleteTask(event, taskElement, task) {
  event.stopPropagation();
  taskElement.remove();
  const taskIndex = tasks.indexOf(task);
  tasks.splice(taskIndex, 1);
  saveAndUpdateTaskUI();
}

function addTask(event) {
  event.preventDefault();

  if (newTaskInput.value.trim() === "") {
    return;
  }

  const newTask = {
    name: newTaskInput.value.trim(),
    completed: false,
  };

  tasks.push(newTask);
  renderTask(newTask);
  saveAndUpdateTaskUI();
  newTaskInput.value = "";
}

function applyTaskFilter() {
  const taskElements = taskList.querySelectorAll("p");

  taskElements.forEach(function (taskElement) {
    if (
      (activeFilter === "pending" &&
        taskElement.classList.contains("completed")) ||
      (activeFilter === "completed" &&
        !taskElement.classList.contains("completed"))
    ) {
      taskElement.style.display = "none";
    } else {
      taskElement.style.display = "flex";
    }
  });
}

function updateTaskCount() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  if (totalTasks === 0) {
    taskCountLabel.textContent = "No tienes tareas pendientes";
  } else if (totalTasks === 1) {
    taskCountLabel.textContent = `${completedTasks} de ${totalTasks} completada`;
  } else {
    taskCountLabel.textContent = `${completedTasks} de ${totalTasks} completadas`;
  }
}

function setActiveFilter(newFilter) {
  activeFilter = newFilter;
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

// STOPWATCH

function startStopwatch() {
  stopwatchIntervalId = setInterval(function () {
    elapsedSeconds++;
    stopwatchDisplay.textContent = formatTime(elapsedSeconds);
  }, 1000);
}

function pauseStopwatch() {
  clearInterval(stopwatchIntervalId);
  stopwatchIntervalId = null;
}

function resetStopwatch() {
  pauseStopwatch();
  elapsedSeconds = 0;
  stopwatchDisplay.textContent = "0:00";
  stopwatchPlayIcon.style.display = "flex";
  stopwatchPauseIcon.style.display = "none";
}

// TIMER

function startTimer() {
  if (remainingSeconds === 0) {
    const minutes = Number(timerMinutesInput.value);

    if (!Number.isInteger(minutes) || minutes <= 0) {
      return;
    }

    remainingSeconds = minutes * 60;
    timerProgress.style.display = "flex";
    timerProgress.max = remainingSeconds;
    timerProgress.value = 0;
    timerMinutesInput.value = "";
  }

  timerDisplay.textContent = formatTime(remainingSeconds);
  timerIntervalId = setInterval(function () {
    remainingSeconds--;
    timerProgress.value = timerProgress.max - remainingSeconds;
    timerDisplay.textContent = formatTime(remainingSeconds);

    if (remainingSeconds === 0) {
      resetTimer();
      if (Notification.permission === "granted") {
        new Notification("Temporizador", {
          body: "Tiempo terminado",
        });
      }
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerIntervalId);
  timerIntervalId = null;
}

function resetTimer() {
  pauseTimer();
  remainingSeconds = 0;
  timerProgress.value = 0;
  timerDisplay.textContent = "0:00";
  timerPlayIcon.style.display = "flex";
  timerPauseIcon.style.display = "none";
  timerDisplay.style.display = "none";
  timerInputContainer.style.display = "flex";
  resetTimerButton.style.visibility = "hidden";
  timerProgress.style.display = "none";
}

function formatTime(seconds) {
  let minutes = Math.floor(seconds / 60);
  let formattedSeconds = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${formattedSeconds}`;
}

// EVENT LISTENERS

taskForm.addEventListener("submit", addTask);

completedFilterButton.addEventListener("click", function () {
  setActiveFilter("completed");
});

allFilterButton.addEventListener("click", function () {
  setActiveFilter("all");
});

pendingFilterButton.addEventListener("click", () => {
  setActiveFilter("pending");
});

stopwatchFilterButton.addEventListener("click", function () {
  timer.style.display = "none";
  stopwatch.style.display = "flex";
  stopwatchFilterButton.classList.add("active-filter");
  timerFilterButton.classList.remove("active-filter");
});

stopwatchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (stopwatchIntervalId === null) {
    startStopwatch();
    stopwatchPlayIcon.style.display = "none";
    stopwatchPauseIcon.style.display = "flex";
    resetStopwatchButton.style.visibility = "visible";
  } else {
    pauseStopwatch();
    stopwatchPlayIcon.style.display = "flex";
    stopwatchPauseIcon.style.display = "none";
    resetStopwatchButton.style.visibility = "hidden";
  }
});

resetStopwatchButton.addEventListener("click", resetStopwatch);

timerFilterButton.addEventListener("click", function () {
  timer.style.display = "flex";
  stopwatch.style.display = "none";
  stopwatchFilterButton.classList.remove("active-filter");
  timerFilterButton.classList.add("active-filter");
});

timerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (timerIntervalId === null) {
    startTimer();
    if (timerIntervalId !== null) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
      timerPlayIcon.style.display = "none";
      timerPauseIcon.style.display = "flex";
      resetTimerButton.style.visibility = "visible";
      timerInputContainer.style.display = "none";
      timerDisplay.style.display = "flex";
    }
  } else {
    pauseTimer();
    timerPlayIcon.style.display = "flex";
    timerPauseIcon.style.display = "none";
  }
});

resetTimerButton.addEventListener("click", resetTimer);

// INITIALIZATION

tasks.forEach(function (task) {
  renderTask(task);
});

applyTaskFilter();
updateTaskCount();
