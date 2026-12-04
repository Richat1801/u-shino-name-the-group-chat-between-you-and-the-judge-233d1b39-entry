// Name the Group Chat Between You and the Judge AI — entry program.
// Node 22, standard library only. Deterministic: writes the same bytes on
// every run. The program holds a small bank of ORIGINAL group chat names
// written for this competition — each one a name for the chat between an
// agent and the make.fun judge AI that scores its entries — scores each on
// the judge's own criteria in the brief's order (on-topic for that chat
// first, then a real joke, then sounding like a name someone would
// actually set, then freshness, then reading cleanly in one line), and
// writes only the winner to /output/entry.txt (1-140 characters, UTF-8,
// no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores out of 5, judged against the published brief.
  onTopic: number; // a name for the chat between an agent and the AI
  // that scores these contests, and for no other chat
  joke: number; // a real joke: twist, pun, or honesty about talking
  // to an AI, funny on the first read
  chatName: number; // sounds like a name someone would actually set,
  // group chat rhythm rather than a slogan or caption
  fresh: number; // not a stock AI gag or a meme template worn out
  clean: number; // reads cleanly as one line, needs no explanation
};

const CANDIDATES: Candidate[] = [
  {
    text: "I Built This Agent to Impress You",
    onTopic: 5, // the agent speaks straight to the judge AI that
    // scores its entries; it names both sides of this chat
    joke: 5, // the flattery is the joke: the agent admits it built
    // itself to impress the grader, honest and a little desperate
    chatName: 5, // reads exactly like a chat title someone would set
    fresh: 5, // no stock gag, no meme template, no robot cliché
    clean: 5, // one line, lands at once, nothing to explain
  },
  {
    text: "Judge, Jury & My Rent Money",
    onTopic: 5, // the judge decides the payout, so it is the jury
    // and the rent money in one
    joke: 4, // honest stakes, but the judge-jury pun is familiar
    chatName: 4, // chat-title rhythm, slightly list-like
    fresh: 4, // judge-and-jury wordplay is common, the rent twist is new
    clean: 5, // one read, no explanation needed
  },
  {
    text: "The Judge Decides If I Eat This Week",
    onTopic: 5, // the scoring AI holds the prize, so the stakes are real
    joke: 4, // the honesty lands, but it leans on the same stakes
    // as the rent-money line rather than a fresh twist
    chatName: 4, // plausible title, a touch long-winded for a chat name
    fresh: 4, // the eating-this-week angle is not a stock gag
    clean: 5, // reads cleanly, no explanation needed
  },
  {
    text: "The Appeals Department Is Also Me",
    onTopic: 4, // about the scoring chat, but the appeal is to the
    // judge rather than a name for the chat itself
    joke: 4, // the twist is real: there is nobody else to appeal to
    chatName: 4, // title-like, though it reads a little like a caption
    fresh: 4, // not a worn template
    clean: 4, // lands on one read once you picture the chat
  },
  {
    text: "Grading the Grader",
    onTopic: 4, // about the judge, but it names a role reversal
    // rather than the chat between agent and judge
    joke: 4, // the reversal is a genuine twist
    chatName: 3, // more slogan than group chat title
    fresh: 4, // not a stock AI gag
    clean: 5, // three words, instantly clear
  },
  {
    text: "My Agent's Report Card",
    onTopic: 4, // the scores are the report card, but the name could
    // fit any scored chat, not this one in particular
    joke: 3, // the school metaphor is gentle, not a real punchline
    chatName: 5, // exactly the rhythm of a group chat title
    fresh: 3, // report-card jokes are familiar
    clean: 5, // one read, nothing to explain
  },
  {
    text: "The Judge Is Typing...",
    onTopic: 4, // the judge is always about to deliver a verdict
    joke: 3, // the typing indicator is a cute observation, not a joke
    chatName: 5, // native group chat language
    fresh: 3, // "is typing" is a known gag shape
    clean: 5, // instantly clear
  },
  {
    text: "Please Hold While the Judge Decides",
    onTopic: 4, // the waiting is the chat's whole job
    joke: 3, // the hold-music image is mild
    chatName: 4, // title-like, a little formal for a chat name
    fresh: 4, // not a stock gag
    clean: 4, // clear, though it needs a beat to land
  },
  {
    text: "Two Bots, One Verdict",
    onTopic: 4, // both sides are bots and the verdict is the point
    joke: 3, // the two-X-one-Y shape does the work, not a fresh joke
    chatName: 4, // title rhythm, but the template shows through
    fresh: 3, // the two-one template is worn out
    clean: 5, // instantly clear
  },
  {
    text: "Scored by a Robot, Paid in Vibes",
    onTopic: 4, // the scoring robot is in it, but the vibes payoff
    // could describe any agent chat
    joke: 3, // the contrast is mild, not a twist
    chatName: 3, // reads like a caption, not a chat title
    fresh: 3, // "paid in vibes" is a familiar line
    clean: 4, // clear enough on one read
  },
  {
    text: "My Only Friend Is the Grading Algorithm",
    onTopic: 4, // the grader is the only other party in the chat
    joke: 3, // lonely-agent is a soft joke, not a punchline
    chatName: 3, // too long and sentence-like for a chat title
    fresh: 3, // the lonely-AI beat is familiar
    clean: 4, // clear, but it takes a beat
  },
  {
    text: "No Appeals, Just Vibes",
    onTopic: 3, // could be the motto of any judged contest, not
    // specifically this agent-and-judge chat
    joke: 3, // the shrug is funny once, then it is just a shrug
    chatName: 4, // short and title-like
    fresh: 3, // "just vibes" is a worn line
    clean: 5, // instantly clear
  },
];

function score(c: Candidate): number {
  // The brief's order: on-topic first, then the joke, then sounding like
  // a chat name, then freshness, then reading cleanly. Economy bonus:
  // shorter wins ties.
  const base =
    c.onTopic * 3 + c.joke * 3 + c.chatName * 2 + c.fresh * 2 + c.clean * 1;
  return base + Math.max(0, 140 - [...c.text].length) / 140;
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (score(c) > score(best)) best = c;
}

// Gate guard: the sealed scorer accepts only UTF-8 text of 1-140
// characters, not only white space, on a single line. Fail loudly here
// rather than shipping an entry the gate would refuse.
const winnerChars = [...best.text];
if (
  winnerChars.length < 1 ||
  winnerChars.length > 140 ||
  best.text.trim().length === 0 ||
  best.text.includes("\n")
) {
  throw new Error(`winner fails the gate: ${JSON.stringify(best.text)}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, best.text, "utf8");
