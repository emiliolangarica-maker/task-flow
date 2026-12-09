import {
  completedFilterButton,
  allFilterButton,
  pendingFilterButton,
  stopwatchFilterButton,
  stopwatchForm,
  resetStopwatchButton,
  timerFilterButton,
  timerForm,
  resetTimerButton,
  taskForm,
  timerPlayIcon,
  timerPauseIcon,
  timerInputContainer,
  timerDisplay,
  timer,
  stopwatch,
  stopwatchPlayIcon,
  stopwatchPauseIcon,
} from "./dom.js";
import { appState } from "./state.js";
import { resetStopwatch, startStopwatch, pauseStopwatch } from "./stopwatch.js";
import {
  addTask,
  applyTaskFilter,
  renderTask,
  updateTaskCount,
  setActiveFilter,
} from "./tasks.js";
import { resetTimer, startTimer, pauseTimer } from "./timer.js";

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
  if (appState.stopwatchIntervalId === null) {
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
  if (appState.timerIntervalId === null) {
    startTimer();
    if (appState.timerIntervalId !== null) {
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

appState.tasks.forEach(function (task) {
  renderTask(task);
});

applyTaskFilter();
updateTaskCount();
