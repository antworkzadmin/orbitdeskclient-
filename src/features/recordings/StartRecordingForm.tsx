import { useState } from "react";
import type { FormEvent } from "react";
import { ErrorMessage } from "../../shared/ErrorMessage";
import { PRIMARY_BUTTON } from "../../shared/buttonStyles";
import { getErrorMessage } from "../../shared/getErrorMessage";
import { INPUT } from "../../shared/inputStyles";
import { startRecording } from "./recordingApi";
import type { Recording } from "./recordingTypes";

type StartRecordingFormProps = {
  onStarted: (recording: Recording) => void;
};

export function StartRecordingForm({ onStarted }: StartRecordingFormProps) {
  const [meetingLink, setMeetingLink] = useState("");
  const [meetingName, setMeetingName] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setErrorMessage("");

    try {
      const recording = await startRecording(meetingLink, meetingName);
      onStarted(recording);
      clearForm();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }

    setIsSending(false);
  }

  function clearForm() {
    setMeetingLink("");
    setMeetingName("");
  }

  return (
    <form className="rounded-[20px] border border-line bg-surface p-5 sm:p-6" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold">Record a meeting</h2>
      <p className="mt-1 text-ink-muted">
        Works with Google Meet, Zoom and Teams. Someone in the meeting may need to let in “orbitDesk Notetaker”.
      </p>

      <div className="mt-5 grid gap-5">
        <label className="block font-medium">
          Meeting link
          <input
            id="meeting-link"
            className={`mt-2 ${INPUT}`}
            type="url"
            required
            placeholder="https://meet.google.com/abc-defg-hij"
            value={meetingLink}
            onChange={(event) => setMeetingLink(event.target.value)}
          />
        </label>

        <label className="block font-medium">
          Meeting name (optional)
          <input
            id="meeting-name"
            className={`mt-2 ${INPUT}`}
            type="text"
            maxLength={120}
            placeholder="Weekly planning"
            value={meetingName}
            onChange={(event) => setMeetingName(event.target.value)}
          />
        </label>
      </div>

      <ErrorMessage message={errorMessage} />

      <button className={`mt-5 ${PRIMARY_BUTTON}`} type="submit" disabled={isSending}>
        {isSending ? "Sending the bot…" : "Send bot to meeting"}
      </button>
    </form>
  );
}
