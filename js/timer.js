import {
  timerMinutesInput,
  timerProgress,
  timerDisplay,
  timerPlayIcon,
  timerPauseIcon,
  timerInputContainer,
  resetTimerButton,
} from "./dom.js";
import { appState } from "./state.js";
import { formatTime } from "./utils.js";

export function startTimer() {
  if (appState.remainingSeconds === 0) {
    const minutes = Number(timerMinutesInput.value);

    if (!Number.isInteger(minutes) || minutes <= 0) {
      return;
    }

    appState.remainingSeconds = minutes * 60;
    timerProgress.style.display = "flex";
    timerProgress.max = appState.remainingSeconds;
    timerProgress.value = 0;
    timerMinutesInput.value = "";
  }

  timerDisplay.textContent = formatTime(appState.remainingSeconds);
  appState.timerIntervalId = setInterval(function () {
    appState.remainingSeconds--;
    timerProgress.value = timerProgress.max - appState.remainingSeconds;
    timerDisplay.textContent = formatTime(appState.remainingSeconds);

    if (appState.remainingSeconds === 0) {
      resetTimer();
      if (Notification.permission === "granted") {
        new Notification("Temporizador", {
          body: "Tiempo terminado",
        });
      }
    }
  }, 1000);
}

export function pauseTimer() {
  clearInterval(appState.timerIntervalId);
  appState.timerIntervalId = null;
}

export function resetTimer() {
  pauseTimer();
  appState.remainingSeconds = 0;
  timerProgress.value = 0;
  timerDisplay.textContent = "0:00";
  timerPlayIcon.style.display = "flex";
  timerPauseIcon.style.display = "none";
  timerDisplay.style.display = "none";
  timerInputContainer.style.display = "flex";
  resetTimerButton.style.visibility = "hidden";
  timerProgress.style.display = "none";
}
