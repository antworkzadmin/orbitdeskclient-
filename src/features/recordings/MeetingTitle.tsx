import { useState } from "react";
import type { FormEvent } from "react";
import { ErrorMessage } from "../../shared/ErrorMessage";
import { PRIMARY_BUTTON, SECONDARY_BUTTON, TEXT_BUTTON } from "../../shared/buttonStyles";
import { getErrorMessage } from "../../shared/getErrorMessage";
import { INPUT } from "../../shared/inputStyles";
import { renameRecording } from "./recordingApi";
import type { Recording } from "./recordingTypes";

type MeetingTitleProps = {
  recording: Recording;
  onRenamed: () => Promise<void>;
};

export function MeetingTitle({ recording, onRenamed }: MeetingTitleProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function startEditing() {
    setNewName(recording.meetingName);
    setErrorMessage("");
    setIsEditing(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await renameRecording(recording.id, newName);
      await onRenamed();
      setIsEditing(false);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  if (!isEditing) {
    return (
      <div className="flex flex-wrap items-center gap-x-4">
        <h1 className="min-w-0 text-3xl font-semibold tracking-tight break-words">{recording.meetingName}</h1>
        <button className={TEXT_BUTTON} type="button" onClick={startEditing}>
          Rename
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="block font-medium" htmlFor="new-meeting-name">
        Meeting name
      </label>
      <div className="mt-2 flex flex-wrap gap-3">
        <input
          id="new-meeting-name"
          className={INPUT}
          type="text"
          required
          autoFocus
          maxLength={120}
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
        />
        <button className={PRIMARY_BUTTON} type="submit">
          Save
        </button>
        <button className={SECONDARY_BUTTON} type="button" onClick={() => setIsEditing(false)}>
          Cancel
        </button>
      </div>
      <ErrorMessage message={errorMessage} />
    </form>
  );
}
