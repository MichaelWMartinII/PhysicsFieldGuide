// The AI tutor runs on Michael's own machine, so it can be offline.
const TUTOR_URL = 'https://elwinransom.michaelwmartinjr.com/api/demo/physics-hint';

export const TUTOR_OFFLINE =
  "The AI tutor runs on Michael's laptop and is offline right now. The problems still work — try the tutor again later.";

export interface TutorMessage { role: 'user' | 'assistant'; content: string; }

/** What the book knows about an exercise, so the tutor doesn't have to work it out. */
export interface TutorReference {
  answer: string;
  /** Whether the answer box is right, or null if it's empty. */
  correct: boolean | null;
  hints: string[];
  solution: string;
  /** Whether the student has already seen the solution. */
  solutionShown: boolean;
}

interface TutorRequest {
  problem: string;
  attempt: string | null;
  unit: string;
  /** Left out for a general question. */
  reference?: TutorReference;
  messages: TutorMessage[];
}

/**
 * Sends the conversation and calls onReply with the whole reply so far as it streams in.
 * Throws if the tutor can't be reached. Its own errors, such as the daily limit, arrive as the reply.
 */
export async function askTutor(request: TutorRequest, onReply: (reply: string) => void) {
  const res = await fetch(TUTOR_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!res.ok || !res.body) throw new Error(`Tutor answered ${res.status}`);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  let reply = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) return;
    // A message can be split across two chunks, so keep the unfinished last line.
    const lines = (pending + decoder.decode(value, { stream: true })).split('\n');
    pending = lines.pop() ?? '';
    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      let msg;
      try {
        msg = JSON.parse(line.slice(6).trim());
      } catch {
        continue;
      }
      if (msg.type === 'done') return;
      if ((msg.type === 'token' || msg.type === 'error') && msg.content) {
        reply = msg.type === 'error' ? msg.content : reply + msg.content;
        onReply(reply);
      }
    }
  }
}
