import { formatDate } from "../../shared/formatDate";
import { formatTime } from "../../shared/formatTime";
import type { MeetingSummary } from "../summaries/summaryTypes";
import type { TranscriptLine } from "../transcripts/transcriptTypes";
import type { Recording } from "./recordingTypes";

export function createNotesText(
  recording: Recording,
  summary: MeetingSummary | null,
  transcriptLines: TranscriptLine[],
) {
  const textLines = [recording.meetingName, formatDate(recording.createdAt)];

  if (summary !== null) {
    textLines.push("", "Summary", summary.overview);
    addList(textLines, "Key points", summary.keyPoints);
    addList(textLines, "Action items", summary.actionItems);
  }

  textLines.push("", "Transcript");

  for (const line of transcriptLines) {
    textLines.push(`${formatTime(line.startSeconds)} ${line.speakerName}: ${line.text}`);
  }

  return textLines.join("\n");
}

function addList(textLines: string[], title: string, items: string[]) {
  if (items.length === 0) {
    return;
  }

  textLines.push("", title);

  for (const item of items) {
    textLines.push(`- ${item}`);
  }
}
