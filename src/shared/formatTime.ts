const SECONDS_IN_MINUTE = 60;
const SECONDS_IN_HOUR = 3600;

// Turns 75 into "1:15" and 3675 into "1:01:15".
export function formatTime(totalSeconds: number) {
  const wholeSeconds = Math.floor(totalSeconds);
  const hours = Math.floor(wholeSeconds / SECONDS_IN_HOUR);
  const minutes = Math.floor((wholeSeconds % SECONDS_IN_HOUR) / SECONDS_IN_MINUTE);
  const seconds = wholeSeconds % SECONDS_IN_MINUTE;

  if (hours > 0) {
    return `${hours}:${addZero(minutes)}:${addZero(seconds)}`;
  }

  return `${minutes}:${addZero(seconds)}`;
}

function addZero(value: number) {
  return String(value).padStart(2, "0");
}
