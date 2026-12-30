import { SECONDARY_BUTTON } from "../../shared/buttonStyles";
import { isBotActive, isStillChanging } from "./recordingStatus";
import type { Recording, RecordingAction } from "./recordingTypes";

type RecordingControlsProps = {
  recording: Recording;
  isWorking: boolean;
  onAction: (action: RecordingAction) => void;
};

export function RecordingControls({ recording, isWorking, onAction }: RecordingControlsProps) {
  const canRetry = canTryAgain(recording);

  if (!isStillChanging(recording) && !canRetry) {
    return null;
  }

  function showButton(action: RecordingAction, text: string) {
    return (
      <button
        className={SECONDARY_BUTTON}
        type="button"
        disabled={isWorking}
        onClick={() => onAction(action)}
      >
        {text}
      </button>
    );
  }

  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {recording.status === "recording" && showButton("pause", "Pause")}
      {recording.status === "paused" && showButton("resume", "Resume")}
      {isBotActive(recording) && showButton("finish", "Finish recording")}
      {isStillChanging(recording) && showButton("refresh", "Check now")}
      {canRetry && showButton("retry", "Try again")}
    </div>
  );
}

function canTryAgain(recording: Recording) {
  if (recording.status !== "finished") {
    return false;
  }

  if (recording.transcriptStatus === "failed" || recording.transcriptStatus === "empty") {
    return true;
  }

  return recording.summaryStatus === "failed";
}
