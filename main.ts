// Best AI Video Formula for Animation — the hand-in program for the
// make.fun "Best AI Video Formula for Animation — Lock Character,
// Sound & Quality" bounty.
// https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
//
// The bounty asks for a compact, repeatable formula for AI animation
// video, 1 to 1000 characters: prompt template, workflow, tool chain
// and settings that lock one character, one sound and one look across
// every scene, applied scene by scene to the published example story
// (Milo the Orange Cat and the Rain Lantern). No video file is asked
// for: the entry is the written formula itself. This program writes
// exactly that formula to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The formula locks the character with a character sheet, a fixed
// seed (4242) and a reference image carried into every scene; the
// sound with one voice per character (Milo's voice M1), a stated sound
// design and a music plan; the quality with a fixed resolution, one
// style and motion settings. The tool chain names real tools in step
// order, and each of the three Milo scenes gets its own prompt from
// the same template, so another creator could rerun it tomorrow. The
// carry rule is the consistency check itself: frame 1 of every new
// scene is compared against scene 1 before rendering continues, so a
// drift is caught at the first frame instead of at the final cut.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a full AI animation video formula, 1-1000 characters,
// applied scene by scene to Milo the Orange Cat and the Rain Lantern.
const LINE =
  "FORMULA — Character: Milo, small orange tabby, big green eyes, blue knitted scarf; seed 4242 + reference image in every prompt. Template: '[Milo] + [action] + [setting], Pixar-style 3D, 9:16, 24fps, soft warm light, slow smooth motion, seed 4242'. Chain: Midjourney stills → Runway Gen-4 motion → ElevenLabs voice M1 → CapCut edit. Sound: soft rain loop, gentle piano, Milo's warm meow, one voice. S1: Milo walks in gentle rain, lantern unlit. S2: lantern lights warm gold, rain turns to sparkles. S3: Milo shares the light with friends under one big umbrella. Carry: same sheet, seed, ref, voice and style line every scene; check frame 1 against scene 1 before rendering on.";

// The gate the house scorer enforces: UTF-8 text of 1 to 1000
// characters, not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `entry must be 1-1000 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
