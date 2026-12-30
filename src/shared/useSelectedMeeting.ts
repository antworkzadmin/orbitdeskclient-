import { useEffect, useState } from "react";

const MEETING_ADDRESS = "#meeting-";

export function createMeetingAddress(recordingId: string) {
  return `${MEETING_ADDRESS}${recordingId}`;
}

// The open meeting is part of the page address, so reload and the back button work.
export function useSelectedMeeting() {
  const [selectedMeetingId, setSelectedMeetingId] = useState(readMeetingId());

  useEffect(() => {
    function handleAddressChange() {
      setSelectedMeetingId(readMeetingId());
      window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", handleAddressChange);
    return () => window.removeEventListener("hashchange", handleAddressChange);
  }, []);

  return selectedMeetingId;
}

function readMeetingId() {
  const address = window.location.hash;

  if (!address.startsWith(MEETING_ADDRESS)) {
    return "";
  }

  return address.slice(MEETING_ADDRESS.length);
}
