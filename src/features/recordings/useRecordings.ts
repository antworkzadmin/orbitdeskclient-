import { useEffect, useState } from "react";
import { getErrorMessage } from "../../shared/getErrorMessage";
import { useRepeat } from "../../shared/useRepeat";
import { fetchRecordings } from "./recordingApi";
import { isStillChanging } from "./recordingStatus";
import type { Recording } from "./recordingTypes";

export function useRecordings() {
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    loadRecordings();
  }, []);

  useRepeat(isAnyStillChanging(recordings), loadRecordings);

  async function loadRecordings() {
    try {
      const savedRecordings = await fetchRecordings();
      setRecordings(savedRecordings);
      setLoadError("");
    } catch (error) {
      setLoadError(getErrorMessage(error));
    }

    setIsLoading(false);
  }

  return { recordings, isLoading, loadError, loadRecordings };
}

function isAnyStillChanging(recordings: Recording[]) {
  for (const recording of recordings) {
    if (isStillChanging(recording)) {
      return true;
    }
  }

  return false;
}
