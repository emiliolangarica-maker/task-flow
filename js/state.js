import { loadTasks } from "./storage.js";

// APPLICATION STATE

export const appState = {
  activeFilter: "pending",
  tasks: loadTasks(),
  elapsedSeconds: 0,
  stopwatchIntervalId: null,
  remainingSeconds: 0,
  timerIntervalId: null,
};
