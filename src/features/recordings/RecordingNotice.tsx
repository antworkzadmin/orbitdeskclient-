import { isBeforeRecording } from "./recordingStatus";
import type { Recording } from "./recordingTypes";

type RecordingNoticeProps = {
  recording: Recording;
};

// Without this, people start talking too early and those words are missing from the transcript.
export function RecordingNotice({ recording }: RecordingNoticeProps) {
  if (!isBeforeRecording(recording)) {
    return null;
  }

  return (
    <p className="mt-5 rounded-[10px] bg-amber-soft px-4 py-3 text-amber-ink">
      The bot is not recording yet. Let it into the meeting, then wait until you see “Recording” here before you start.
      Anything said earlier is not in the transcript.
    </p>
  );
}
