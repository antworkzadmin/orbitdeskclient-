export function downloadText(fileName: string, text: string) {
  const file = new Blob([text], { type: "text/plain;charset=utf-8" });
  const address = URL.createObjectURL(file);

  const link = document.createElement("a");
  link.href = address;
  link.download = fileName;
  link.click();

  URL.revokeObjectURL(address);
}
