const SERVER_NOT_REACHED = "Could not reach the server. Is it running?";

export async function getFromServer<Answer>(path: string) {
  return callServer<Answer>(path, { method: "GET" });
}

export async function postToServer<Answer>(path: string, body: object) {
  return callServer<Answer>(path, createOptionsWithBody("POST", body));
}

export async function patchOnServer<Answer>(path: string, body: object) {
  return callServer<Answer>(path, createOptionsWithBody("PATCH", body));
}

function createOptionsWithBody(method: string, body: object) {
  return {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

async function callServer<Answer>(path: string, options: RequestInit) {
  const response = await sendRequest(path, options);
  const answer = await readAnswer(response);

  if (!response.ok) {
    throw new Error(findErrorMessage(answer));
  }

  return answer as Answer;
}

async function sendRequest(path: string, options: RequestInit) {
  try {
    return await fetch(path, options);
  } catch {
    throw new Error(SERVER_NOT_REACHED);
  }
}

async function readAnswer(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    // The Vite proxy sends an empty answer when the server is not running.
    throw new Error(SERVER_NOT_REACHED);
  }
}

function findErrorMessage(answer: unknown) {
  if (typeof answer === "object" && answer !== null && "message" in answer) {
    return String(answer.message);
  }

  return "Something went wrong. Please try again.";
}
