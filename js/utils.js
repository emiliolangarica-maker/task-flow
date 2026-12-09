export function formatTime(seconds) {
  let minutes = Math.floor(seconds / 60);
  let formattedSeconds = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${formattedSeconds}`;
}
