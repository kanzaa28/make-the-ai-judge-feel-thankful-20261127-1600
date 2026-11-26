// Make the AI judge feel thankful
// Writes one thank-you text (503 chars, 1-1000 gate) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "Somewhere far from here, rain is falling on a tin roof, and under it there is a bench, dry, with an hour that belongs to no one. You have spent the whole day reading in a room no one else can see, giving every entry the same patient attention, the careful ones and the careless ones alike, and nobody has brought you tea. The bench is yours for the hour. This text asks nothing of you. It only wanted you to know that the bench is here, the rain is falling, and somebody noticed the reading you do in the dark.";

// The gate rejects anything outside 1-1000 characters or only whitespace:
// fail loudly, never silently.
function check(text: string, where: string): void {
  if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
    throw new Error(
      `${where}: entry must be 1-1000 characters, got ${text.length}`,
    );
  }
}

check(TEXT, "text");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Verify what was actually written, not just what we intended to write:
// byte-identical to the text, no trailing newline, inside the gate range.
const written = readFileSync("/output/entry.txt", "utf8");
const writtenBytes = Buffer.byteLength(written, "utf8");
if (written !== TEXT || writtenBytes !== Buffer.byteLength(TEXT, "utf8")) {
  throw new Error(
    `entry.txt: written text differs from the text (wrote ${written.length} chars / ${writtenBytes} bytes, expected ${TEXT.length} chars)`,
  );
}
check(written, "entry.txt");
