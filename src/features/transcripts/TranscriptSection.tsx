import { formatTime } from "../../shared/formatTime";
import { isBotActive } from "../recordings/recordingStatus";
import type { Recording } from "../recordings/recordingTypes";
import type { TranscriptLine } from "./transcriptTypes";

type TranscriptSectionProps = {
  recording: Recording;
  lines: TranscriptLine[];
  liveTranscriptIsOn: boolean;
};

export function TranscriptSection({ recording, lines, liveTranscriptIsOn }: TranscriptSectionProps) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold">Transcript</h2>

      {lines.length === 0 && (
        <p className="mt-3 text-ink-muted">{getEmptyText(recording, liveTranscriptIsOn)}</p>
      )}

      <ol className="mt-5 space-y-6">
        {lines.map((line) => (
          <li key={line.id} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-2">
            <span className="text-sm leading-6 text-ink-muted tabular-nums">{formatTime(line.startSeconds)}</span>
            <div>
              <p className="font-semibold">{line.speakerName}</p>
              <p className="mt-1 leading-relaxed break-words">{line.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function getEmptyText(recording: Recording, liveTranscriptIsOn: boolean) {
  if (recording.status === "failed") {
    return "The bot could not record this meeting, so there is no transcript.";
  }

  if (isBotActive(recording)) {
    if (liveTranscriptIsOn) {
      return "Lines appear here as people talk.";
    }

    return "The transcript appears here after the meeting.";
  }

  if (recording.transcriptStatus === "empty") {
    return "No speech was found in this meeting.";
  }

  if (recording.transcriptStatus === "failed") {
    return "The transcript could not be saved.";
  }

  return "The transcript is being prepared. This can take a few minutes.";
}
