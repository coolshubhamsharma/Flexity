import { Citation } from "./types";

export type SSEEvent =
  | { type: "tool"; payload: string }
  | { type: "text"; payload: string }
  | { type: "citations"; payload: Citation[] }
  | { type: "done" };

export function parseSSE(data: string): SSEEvent {
  const [type, payload = ""] = data.split("|", 2);

  if (type === "citations") {
    return {
      type: "citations",
      payload: JSON.parse(payload) as Citation[],
    };
  }

  if (type === "done") {
    return { type: "done" };
  }

  if (type === "tool" || type === "text") {
    return { type, payload };
  }

  return { type: "text", payload: "" };
}
