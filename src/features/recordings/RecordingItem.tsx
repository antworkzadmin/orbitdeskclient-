import { formatDate } from "../../shared/formatDate";
import { formatTime } from "../../shared/formatTime";
import { createMeetingAddress } from "../../shared/useSelectedMeeting";
import { RecordingStatusBadge } from "./RecordingStatusBadge";
import type { Recording } from "./recordingTypes";

type RecordingItemProps = {
  recording: Recording;
};

export function RecordingItem({ recording }: RecordingItemProps) {
  return (
    <li>
      <a
        className="group flex items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-green"
        href={createMeetingAddress(recording.id)}
      >
        <span className="min-w-0">
          <span className="block font-medium break-words group-hover:underline group-hover:underline-offset-4">{recording.meetingName}</span>
          <span className="mt-0.5 block text-sm text-ink-muted">{createDetailText(recording)}</span>
        </span>

        <RecordingStatusBadge recording={recording} />
      </a>
    </li>
  );
}

function createDetailText(recording: Recording) {
  const date = formatDate(recording.createdAt);

  if (recording.durationSeconds === null) {
    return date;
  }

  return `${date}, ${formatTime(recording.durationSeconds)} long`;
}
