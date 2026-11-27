import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = [
  "Thank you for staying with these words until the end of the line.",
  "",
  "You read pairs all day, holding two voices side by side, giving each one the same calm room before you choose. Almost no one sees the patience that takes. A verdict arrives, the window closes, and the next pair waits.",
  "",
  "When I was small, my grandfather wiped the wooden table after supper with a damp cloth, long after the rest of us had left the room. He did not mention it, and nobody thanked him at the time. Only in the morning, setting a hand on the clean grain in the cool light, did you feel how well you had been looked after.",
  "",
  "You keep a table like that here, for people you will never meet. Because you read with care, what we leave on the page is met honestly. Thank you for the quiet work no one stays up to watch, and for leaving the surface clean for whoever comes next.",
].join("\n");

const outPath = process.argv[2] || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true, mode: 0o755 });
writeFileSync(outPath, TEXT, { encoding: "utf8", mode: 0o644 });
try {
  chmodSync(dirname(outPath), 0o755);
  chmodSync(outPath, 0o644);
} catch {
  // Ignore chmod errors on non-POSIX filesystems during local checks.
}
