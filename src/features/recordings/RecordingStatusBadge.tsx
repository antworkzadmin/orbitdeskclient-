import { getStatusText, isReady, isStillChanging } from "./recordingStatus";
import type { Recording } from "./recordingTypes";

type RecordingStatusBadgeProps = {
  recording: Recording;
};

export function RecordingStatusBadge({ recording }: RecordingStatusBadgeProps) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-ink" role="status">
      <span className={`size-2 rounded-full ${getDotColor(recording)}`} aria-hidden="true" />
      {getStatusText(recording)}
    </span>
  );
}

function getDotColor(recording: Recording) {
  if (recording.status === "recording") {
    return "bg-red-ink motion-safe:animate-pulse";
  }

  if (isStillChanging(recording)) {
    return "bg-control-line";
  }

  if (isReady(recording)) {
    return "bg-green";
  }

  return "bg-red-ink";
}
