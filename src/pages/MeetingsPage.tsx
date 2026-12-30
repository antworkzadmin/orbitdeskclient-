import { RecordingList } from "../features/recordings/RecordingList";
import { StartRecordingForm } from "../features/recordings/StartRecordingForm";
import { useRecordings } from "../features/recordings/useRecordings";
import { ErrorMessage } from "../shared/ErrorMessage";
import { SECONDARY_BUTTON } from "../shared/buttonStyles";
import { createMeetingAddress } from "../shared/useSelectedMeeting";

export function MeetingsPage() {
  const { recordings, isLoading, loadError, loadRecordings } = useRecordings();

  function openMeeting(recordingId: string) {
    window.location.hash = createMeetingAddress(recordingId);
  }

  return (
    <main className="mx-auto max-w-2xl px-5 py-10 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Meetings</h1>

      <div className="mt-6">
        <StartRecordingForm onStarted={(recording) => openMeeting(recording.id)} />
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Your meetings</h2>

        {isLoading && <p className="mt-3 text-ink-muted">Loading your meetings…</p>}

        {loadError !== "" && (
          <div>
            <ErrorMessage message={loadError} />
            <button className={`mt-3 ${SECONDARY_BUTTON}`} type="button" onClick={loadRecordings}>
              Try again
            </button>
          </div>
        )}

        {!isLoading && (loadError === "" || recordings.length > 0) && (
          <RecordingList recordings={recordings} />
        )}
      </section>
    </main>
  );
}
