import { MeetingDetailsPage } from "./pages/MeetingDetailsPage";
import { MeetingsPage } from "./pages/MeetingsPage";
import { useSelectedMeeting } from "./shared/useSelectedMeeting";

export function App() {
  const selectedMeetingId = useSelectedMeeting();

  if (selectedMeetingId === "") {
    return <MeetingsPage />;
  }

  return <MeetingDetailsPage key={selectedMeetingId} recordingId={selectedMeetingId} />;
}
