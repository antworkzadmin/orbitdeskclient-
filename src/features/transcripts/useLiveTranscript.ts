import { useEffect, useState } from "react";
import type { TranscriptLine } from "./transcriptTypes";

// Receives new lines from the server while people are talking.
// Returns null until the live connection has sent its first answer.
export function useLiveTranscript(recordingId: string, isOn: boolean) {
  const [liveLines, setLiveLines] = useState<TranscriptLine[] | null>(null);

  useEffect(() => {
    if (!isOn) {
      setLiveLines(null);
      return;
    }

    const connection = new EventSource(`/api/recordings/${recordingId}/transcript/live`);

    connection.addEventListener("saved-lines", (event) => {
      setLiveLines(JSON.parse(event.data));
    });

    connection.addEventListener("line", (event) => {
      const newLine: TranscriptLine = JSON.parse(event.data);
      setLiveLines((currentLines) => addLine(currentLines, newLine));
    });

    return () => connection.close();
  }, [recordingId, isOn]);

  return liveLines;
}

function addLine(currentLines: TranscriptLine[] | null, newLine: TranscriptLine) {
  if (currentLines === null) {
    return [newLine];
  }

  for (const line of currentLines) {
    if (line.id === newLine.id) {
      return currentLines;
    }
  }

  return [...currentLines, newLine];
}
