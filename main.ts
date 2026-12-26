// Battery at 12 Percent: The Funniest One-Line Excuse — one line,
// 1 to 140 characters, a funny excuse for a phone dying at 12%.
// The judge weighs wit first, then punchiness: a specific hook,
// a twist at the end, and a clean landing beat generic battery
// complaints every time.
//
// Variants weighed:
// 1. The line below: the phone sees "we need to talk" and chooses
//    death over delivering it — the 12% becomes a decision, the
//    quoted text is instantly recognisable, and the twist lands
//    in the final words.
// 2. "My phone died at 12% because even it knew that conversation
//    needed a dramatic exit." — punchy, but "that conversation"
//    is vaguer than a quoted message.
// 3. "At 12% my phone didn't die; it quit after seeing 47 unread
//    texts." — specific number helps, but quitting over unread
//    texts is a well-worn joke shape.
// 4. "Sorry, my phone died at 12% — it would rather be a brick
//    than read another 'per my last email.'" — funny at work,
//    narrower audience than a dreaded personal text.
// 5. "My battery gave up at 12%, just like me at the gym." —
//    relatable but a generic self-deprecating comparison with
//    no twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I disappeared: at 12% my phone saw your 'we need to talk' and chose death over delivering it.";
const LIMIT = 140;

// The gate: one line of 1 to 140 characters, not only whitespace.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, phone chose the exit, charger forgiven)`);
