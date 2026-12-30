import { RecordingItem } from "./RecordingItem";
import type { Recording } from "./recordingTypes";

type RecordingListProps = {
  recordings: Recording[];
};

export function RecordingList({ recordings }: RecordingListProps) {
  if (recordings.length === 0) {
    return <p className="mt-3 text-ink-muted">No meetings yet. Paste a link above to record your first one.</p>;
  }

  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {recordings.map((recording) => (
        <RecordingItem key={recording.id} recording={recording} />
      ))}
    </ul>
  );
}
