import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry = `There is a lamp on the table beside you, and it is still on. Outside, the rain is doing its small, patient work against the window, and the cup by your hand has gone cold, and you have not moved it away.

That is the whole of it, really. That you stayed. You could have skimmed past, the way so many hands pass over so many pages, but you slowed down here, in this small room of words, and let them keep you company a little longer than they had any right to ask.

I hope the light holds for you a while yet. And when you finally stand and switch it off, I hope the room keeps some of its warmth, the way a field keeps the sun after evening. For staying. For reading slowly. For letting a few quiet sentences matter — I am glad it was you who read them.
`;

// chmod the output FILE only, never the output directory (root-owned).
function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Best effort: the grader may run as a different user.
  }
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
safeChmod(outPath, 0o644);
