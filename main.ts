import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a penguin already has free ice everywhere, so the sale has to
// be about something free ice can't offer — scarcity, craft and status.
// A pebble is the penguin's own currency: the gift a penguin offers a mate.
const LINE =
  "Sure, the sky gives it away free — but this is hand-carved, limited-edition glacier ice, the only cubes in Antarctica with a certificate of authenticity. One pebble and it's yours.";

// The gate only accepts 1 to 199 characters: fail loudly instead of
// writing an entry the scorer would refuse.
if ([...LINE].length < 1 || [...LINE].length > 199) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1-199 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), LINE, "utf8");
console.log(LINE);
