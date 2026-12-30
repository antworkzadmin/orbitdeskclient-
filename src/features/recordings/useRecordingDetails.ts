import { useEffect, useState } from "react";
import { getErrorMessage } from "../../shared/getErrorMessage";
import { useRepeat } from "../../shared/useRepeat";
import { fetchRecordingDetails, runRecordingAction } from "./recordingApi";
import { isStillChanging } from "./recordingStatus";
import type { RecordingAction, RecordingDetails } from "./recordingTypes";

export function useRecordingDetails(recordingId: string) {
  const [details, setDetails] = useState<RecordingDetails | null>(null);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [isWorking, setIsWorking] = useState(false);

  useEffect(() => {
    loadDetails();
  }, [recordingId]);

  const shouldRepeat = details !== null && isStillChanging(details.recording);
  useRepeat(shouldRepeat, loadDetails);

  async function loadDetails() {
    try {
      const latestDetails = await fetchRecordingDetails(recordingId);
      setDetails(latestDetails);
      setLoadError("");
    } catch (error) {
      setLoadError(getErrorMessage(error));
    }
  }

  async function runAction(action: RecordingAction) {
    setIsWorking(true);
    setActionError("");

    try {
      await runRecordingAction(recordingId, action);
    } catch (error) {
      setActionError(getErrorMessage(error));
    }

    // Load again even after an error, because the status may have changed.
    await loadDetails();
    setIsWorking(false);
  }

  return { details, loadError, actionError, isWorking, loadDetails, runAction };
}
