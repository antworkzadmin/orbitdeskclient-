import type { Recording, RecordingStatus } from "./recordingTypes";

const STATUS_TEXT: Record<RecordingStatus, string> = {
  joining: "Bot is joining",
  waiting: "Waiting to be let in",
  joined: "Starting to record",
  recording: "Recording",
  paused: "Paused",
  processing: "Preparing transcript",
  finished: "Finished",
  failed: "Bot could not record",
};

export function getStatusText(recording: Recording) {
  if (recording.status !== "finished") {
    return STATUS_TEXT[recording.status];
  }

  if (recording.transcriptStatus === "waiting") {
    return "Preparing transcript";
  }

  if (recording.transcriptStatus === "empty") {
    return "No speech found";
  }

  if (recording.transcriptStatus === "failed") {
    return "Transcript failed";
  }

  if (recording.summaryStatus === "waiting") {
    return "Writing summary";
  }

  if (recording.summaryStatus === "failed") {
    return "Summary failed";
  }

  return "Ready";
}

// True when everything this meeting needs is saved.
export function isReady(recording: Recording) {
  if (recording.status !== "finished" || recording.transcriptStatus !== "saved") {
    return false;
  }

  return recording.summaryStatus === "saved" || recording.summaryStatus === "off";
}

// True from sending the bot until it starts to record.
export function isBeforeRecording(recording: Recording) {
  return recording.status === "joining" || recording.status === "waiting" || recording.status === "joined";
}

// True while the bot can still be paused, resumed or stopped.
export function isBotActive(recording: Recording) {
  const activeStatuses: RecordingStatus[] = ["joining", "waiting", "joined", "recording", "paused"];
  return activeStatuses.includes(recording.status);
}

// True while something will still change without the person doing anything.
export function isStillChanging(recording: Recording) {
  if (recording.status === "failed") {
    return false;
  }

  if (recording.status !== "finished") {
    return true;
  }

  if (recording.transcriptStatus === "waiting") {
    return true;
  }

  return recording.transcriptStatus === "saved" && recording.summaryStatus === "waiting";
}
