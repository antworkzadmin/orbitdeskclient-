import { useEffect, useRef } from "react";

const FIVE_SECONDS = 5_000;

// Runs the task every five seconds, for as long as isOn is true.
export function useRepeat(isOn: boolean, task: () => void) {
  const latestTask = useRef(task);

  useEffect(() => {
    latestTask.current = task;
  });

  useEffect(() => {
    if (!isOn) {
      return;
    }

    const timer = setInterval(() => latestTask.current(), FIVE_SECONDS);
    return () => clearInterval(timer);
  }, [isOn]);
}
