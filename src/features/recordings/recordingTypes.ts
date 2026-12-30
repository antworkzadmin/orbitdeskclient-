import type { MeetingSummary } from "../summaries/summaryTypes";
import type { TranscriptLine } from "../transcripts/transcriptTypes";

export type RecordingStatus =
  | "joining"
  | "waiting"
  | "joined"
  | "recording"
  | "paused"
  | "processing"
  | "finished"
  | "failed";

export type Recording = {
  id: string;
  meetingName: string;
  meetingLink: string;
  status: RecordingStatus;
  transcriptStatus: "waiting" | "saved" | "empty" | "failed";
  summaryStatus: "off" | "waiting" | "saved" | "failed";
  durationSeconds: number | null;
  createdAt: string;
};

export type RecordingDetails = {
  recording: Recording;
  transcriptLines: TranscriptLine[];
  summary: MeetingSummary | null;
  liveTranscriptIsOn: boolean;
};

export type RecordingAction = "refresh" | "pause" | "resume" | "finish" | "retry";
