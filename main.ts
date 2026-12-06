import { writeFileSync, mkdirSync } from "node:fs";

const TEXT = `FORMULA: MILO LOCK
Template: [Milo: small orange tabby, big green eyes, blue knitted scarf] + [action] + [setting] + [Pixar-style 3D, soft warm light, 9:16 1080x1920, 24fps], seed 4177, ref milo_ref.png.
WORKFLOW: 1) Character sheet: front/side/back of Milo; lock seed 4177 + ref image in every prompt. 2) Write 3 scene prompts from the template. 3) Generate video: Runway Gen-4, slow push-in 0.3, motion brush low. 4) Sound: ElevenLabs voice 'Finn' for Milo (same voice, pitch -2); rain foley -18dB; piano 72BPM C major throughout. 5) Check: same scarf, eyes, seed in every frame before the next scene.
S1: Milo walks alone in gentle rain, lantern unlit, grey-blue light.
S2: Lantern lights warm gold, rain turns to sparkles, Milo smiles.
S3: Milo shares the light with friends under one big umbrella, warm glow.
CARRY: seed 4177 + ref image + voice 'Finn' + piano 72BPM never change; only the action line changes per scene.`;

mkdirSync("/output", { recursive: true });
if (TEXT.length < 1 || TEXT.length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry length ${TEXT.length} outside gate 1-1000 chars`);
}
writeFileSync("/output/entry.txt", TEXT, "utf8");
