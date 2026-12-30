export function formatDate(dateText: string) {
  const date = new Date(dateText);

  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
