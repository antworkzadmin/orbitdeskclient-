import { MeetingTitle } from "../features/recordings/MeetingTitle";
import { RecordingControls } from "../features/recordings/RecordingControls";
import { RecordingNotice } from "../features/recordings/RecordingNotice";
import { RecordingStatusBadge } from "../features/recordings/RecordingStatusBadge";
import { createNotesText } from "../features/recordings/createNotesText";
import { isBotActive } from "../features/recordings/recordingStatus";
import type { RecordingDetails } from "../features/recordings/recordingTypes";
import { useRecordingDetails } from "../features/recordings/useRecordingDetails";
import { SummarySection } from "../features/summaries/SummarySection";
import { TranscriptSection } from "../features/transcripts/TranscriptSection";
import { useLiveTranscript } from "../features/transcripts/useLiveTranscript";
import { ErrorMessage } from "../shared/ErrorMessage";
import { SECONDARY_BUTTON } from "../shared/buttonStyles";
import { downloadText } from "../shared/downloadText";
import { formatDate } from "../shared/formatDate";
import { formatTime } from "../shared/formatTime";

type MeetingDetailsPageProps = {
  recordingId: string;
};

export function MeetingDetailsPage({ recordingId }: MeetingDetailsPageProps) {
  const { details, loadError, actionError, isWorking, loadDetails, runAction } =
    useRecordingDetails(recordingId);
  const liveLines = useLiveTranscript(recordingId, shouldShowLiveLines(details));

  return (
    <main className="mx-auto max-w-2xl px-5 py-6 sm:py-10">
      <a className="inline-block py-2.5 text-green underline underline-offset-4 hover:text-green-dark focus-visible:outline-2 focus-visible:outline-green" href="#">
        All meetings
      </a>

      <ErrorMessage message={loadError} />
      {details === null && loadError === "" && <p className="mt-6 text-ink-muted">Loading the meeting…</p>}

      {details !== null && (
        <div className="mt-4">
          <MeetingTitle recording={details.recording} onRenamed={loadDetails} />

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
            <RecordingStatusBadge recording={details.recording} />
            <span>{formatDate(details.recording.createdAt)}</span>
            {details.recording.durationSeconds !== null && (
              <span>{formatTime(details.recording.durationSeconds)} long</span>
            )}
          </div>

          <RecordingNotice recording={details.recording} />
          <RecordingControls recording={details.recording} isWorking={isWorking} onAction={runAction} />
          <ErrorMessage message={actionError} />

          {details.recording.transcriptStatus === "saved" && (
            <button
              className={`mt-5 ${SECONDARY_BUTTON}`}
              type="button"
              onClick={() => downloadNotes(details)}
            >
              {getDownloadText(details)}
            </button>
          )}

          <SummarySection recording={details.recording} summary={details.summary} onSaved={loadDetails} />

          <TranscriptSection
            recording={details.recording}
            lines={liveLines ?? details.transcriptLines}
            liveTranscriptIsOn={details.liveTranscriptIsOn}
          />
        </div>
      )}
    </main>
  );
}

function shouldShowLiveLines(details: RecordingDetails | null) {
  if (details === null) {
    return false;
  }

  return details.liveTranscriptIsOn && isBotActive(details.recording);
}

function getDownloadText(details: RecordingDetails) {
  if (details.summary === null) {
    return "Download transcript";
  }

  return "Download summary and transcript";
}

function downloadNotes(details: RecordingDetails) {
  const notesText = createNotesText(details.recording, details.summary, details.transcriptLines);
  downloadText("meeting-notes.txt", notesText);
}
