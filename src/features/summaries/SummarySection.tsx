import type { Recording } from "../recordings/recordingTypes";
import { OverviewEditor } from "./OverviewEditor";
import type { MeetingSummary } from "./summaryTypes";

type SummarySectionProps = {
  recording: Recording;
  summary: MeetingSummary | null;
  onSaved: () => Promise<void>;
};

export function SummarySection({ recording, summary, onSaved }: SummarySectionProps) {
  if (recording.summaryStatus === "off") {
    return null;
  }

  // Without a transcript there is nothing to summarise, and the transcript section explains why.
  if (recording.transcriptStatus !== "saved") {
    return null;
  }

  return (
    <section className="mt-8 rounded-[20px] border border-line bg-surface p-5 sm:p-6">
      <h2 className="text-xl font-semibold">Summary</h2>

      {summary === null && <p className="mt-3 text-ink-muted">{getEmptyText(recording)}</p>}

      {summary !== null && (
        <>
          <OverviewEditor recordingId={recording.id} overview={summary.overview} onSaved={onSaved} />
          <TextList title="Key points" items={summary.keyPoints} emptyText="No key points." />
          <TextList title="Action items" items={summary.actionItems} emptyText="No action items." />
        </>
      )}
    </section>
  );
}

type TextListProps = {
  title: string;
  items: string[];
  emptyText: string;
};

function TextList({ title, items, emptyText }: TextListProps) {
  return (
    <div className="mt-6">
      <h3 className="font-semibold">{title}</h3>

      {items.length === 0 && <p className="mt-1 text-ink-muted">{emptyText}</p>}

      <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-control-line">
        {items.map((item, position) => (
          <li key={position}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function getEmptyText(recording: Recording) {
  if (recording.summaryStatus === "failed") {
    return "The summary could not be written. The transcript is safe. Press “Try again” to retry.";
  }

  return "The summary is being written.";
}
