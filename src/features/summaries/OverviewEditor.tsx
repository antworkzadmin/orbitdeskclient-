import { useState } from "react";
import type { FormEvent } from "react";
import { ErrorMessage } from "../../shared/ErrorMessage";
import { PRIMARY_BUTTON, SECONDARY_BUTTON, TEXT_BUTTON } from "../../shared/buttonStyles";
import { getErrorMessage } from "../../shared/getErrorMessage";
import { INPUT } from "../../shared/inputStyles";
import { saveOverview } from "./summaryApi";

type OverviewEditorProps = {
  recordingId: string;
  overview: string;
  onSaved: () => Promise<void>;
};

export function OverviewEditor({ recordingId, overview, onSaved }: OverviewEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newOverview, setNewOverview] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function startEditing() {
    setNewOverview(overview);
    setErrorMessage("");
    setIsEditing(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await saveOverview(recordingId, newOverview);
      await onSaved();
      setIsEditing(false);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  if (!isEditing) {
    return (
      <div>
        <p className="mt-3 leading-relaxed whitespace-pre-line">{overview}</p>
        <button className={`mt-1 ${TEXT_BUTTON}`} type="button" onClick={startEditing}>
          Edit summary
        </button>
      </div>
    );
  }

  return (
    <form className="mt-3" onSubmit={handleSubmit}>
      <textarea
        id="summary-overview"
        className={`min-h-36 py-3 ${INPUT}`}
        aria-label="Summary"
        required
        autoFocus
        maxLength={10000}
        value={newOverview}
        onChange={(event) => setNewOverview(event.target.value)}
      />
      <div className="mt-3 flex gap-3">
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
