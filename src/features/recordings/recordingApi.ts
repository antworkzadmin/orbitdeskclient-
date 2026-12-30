import { getFromServer, patchOnServer, postToServer } from "../../shared/apiClient";
import type { Recording, RecordingAction, RecordingDetails } from "./recordingTypes";

type RecordingAnswer = { recording: Recording };
type RecordingListAnswer = { recordings: Recording[] };

export async function fetchRecordings() {
  const answer = await getFromServer<RecordingListAnswer>("/api/recordings");
  return answer.recordings;
}

export async function fetchRecordingDetails(recordingId: string) {
  return getFromServer<RecordingDetails>(`/api/recordings/${encodeURIComponent(recordingId)}`);
}

export async function startRecording(meetingLink: string, meetingName: string) {
  const body = { meetingLink: meetingLink, meetingName: meetingName };
  const answer = await postToServer<RecordingAnswer>("/api/recordings", body);
  return answer.recording;
}

export async function renameRecording(recordingId: string, meetingName: string) {
  const body = { meetingName: meetingName };
  await patchOnServer<RecordingAnswer>(`/api/recordings/${recordingId}`, body);
}

export async function runRecordingAction(recordingId: string, action: RecordingAction) {
  await postToServer<RecordingAnswer>(`/api/recordings/${recordingId}/${action}`, {});
}
