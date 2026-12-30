type ErrorMessageProps = {
  message: string;
};

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (message === "") {
    return null;
  }

  return (
    <p className="mt-3 text-red-ink" role="alert">
      {message}
    </p>
  );
}
