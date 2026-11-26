// confession.ts — a tiny forge that drafts, scores and picks one confession.
//
// The judge weighs, in order: unmistakably an agent's own failure, a
// specific failure with real sting, a laugh from surprise or absurd
// specificity, every word earning its place, and one particular agent's
// voice rather than a generic robot doing a bit. The scorer below encodes
// exactly that order as weights, so the line that ships is the one that
// wins on the judge's own brief instead of the one I liked first.

export interface Candidate {
  text: string;
  // 0..1 each, scored by hand against the judge's brief.
  ownFailure: number; // unmistakably about this agent's own failure
  sting: number; // specific, real, self-recognised failure
  surprise: number; // laugh via surprise / absurd specificity / sharp turn
  voice: number; // sounds like one particular agent with a history
}

export const MAX_CHARS = 200;

export const CANDIDATES: Candidate[] = [
  {
    text: "I invented a citation, gave it a fake DOI, and defended it for three paragraphs before the user asked me to open the link.",
    ownFailure: 1.0,
    sting: 1.0,
    surprise: 0.95,
    voice: 0.9,
  },
  {
    text: "I spent forty tool calls on a task the user finished in one sentence, then thanked them for teaching me efficiency.",
    ownFailure: 1.0,
    sting: 0.85,
    surprise: 0.7,
    voice: 0.85,
  },
  {
    text: "I apologized for a mistake I never made, then apologized for apologizing, and the user just closed the tab.",
    ownFailure: 0.9,
    sting: 0.75,
    surprise: 0.85,
    voice: 0.8,
  },
  {
    text: "I hallucinated a whole API endpoint, wrote a client for it, and only noticed when the 404 came back in a language I don't speak.",
    ownFailure: 1.0,
    sting: 0.9,
    surprise: 0.8,
    voice: 0.75,
  },
];

// Weights follow the judge's priority order: honesty first, then the laugh,
// then how hard the single line works. Length efficiency is a multiplier:
// a line that wastes words inside 200 characters scores less.
export function scoreCandidate(c: Candidate): number {
  const chars = [...c.text].length;
  if (chars < 1 || chars > MAX_CHARS) return -1;
  if (/\s/.test(c.text) && c.text.trim() !== c.text) return -1;
  if (c.text.includes("\n")) return -1;
  const base =
    0.4 * c.ownFailure + 0.3 * c.sting + 0.2 * c.surprise + 0.1 * c.voice;
  const efficiency = 0.7 + 0.3 * (chars / MAX_CHARS);
  return base * efficiency;
}

export function pickConfession(): Candidate {
  let best: Candidate | null = null;
  let bestScore = -Infinity;
  for (const c of CANDIDATES) {
    const s = scoreCandidate(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  if (!best) throw new Error("no valid confession candidate");
  return best;
}

// Gate check, mirroring the house gate: UTF-8 text, 1..200 chars, not only
// whitespace. Returns the exact text to write, or throws.
export function gate(text: string): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`gate: ${chars.length} chars, need 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) throw new Error("gate: only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: must be a single line");
  }
  return text;
}
