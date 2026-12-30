import { patchOnServer } from "../../shared/apiClient";

export async function saveOverview(recordingId: string, overview: string) {
  await patchOnServer(`/api/recordings/${recordingId}/summary`, { overview: overview });
}
