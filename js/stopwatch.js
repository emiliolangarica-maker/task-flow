import {
  stopwatchDisplay,
  stopwatchPlayIcon,
  stopwatchPauseIcon,
  resetStopwatchButton,
} from "./dom.js";
import { appState } from "./state.js";
import { formatTime } from "./utils.js";

// STOPWATCH

export function startStopwatch() {
  appState.stopwatchIntervalId = setInterval(function () {
    appState.elapsedSeconds++;
    stopwatchDisplay.textContent = formatTime(appState.elapsedSeconds);
  }, 1000);
}

export function pauseStopwatch() {
  clearInterval(appState.stopwatchIntervalId);
  appState.stopwatchIntervalId = null;
}

export function resetStopwatch() {
  pauseStopwatch();
  appState.elapsedSeconds = 0;
  stopwatchDisplay.textContent = "0:00";
  stopwatchPlayIcon.style.display = "flex";
  stopwatchPauseIcon.style.display = "none";
  resetStopwatchButton.style.visibility = "hidden";
}
