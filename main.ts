// Locked Look — one reusable formula that keeps an animated
// character recognisable in every shot, voice and sound included.
// Writes the formula (at most 1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "LOCKED LOOK (Pip). 1) ANCHOR: front/side/back/3-4 + 6 expressions; paste verbatim every prompt: 'Pip, 4.5 heads tall, round face, copper bob, blunt fringe, teal star hairpin left, nose freckles, mustard coat, navy satchel, red boots; flat gouache, thick ink outline.'",
  "2) SHOT=[anchor]+[one action]+[camera/lens/move]+[light+colour]+[named set, 3 fixed props]; negative: 'extra fingers, outfit/hair change, hairpin right, morphing face, text.'",
  "3) CONTINUITY: fixed seed, sheet as ref (IP-Adapter 0.75/LoRA 0.8); approve keyframes together, image-to-video 4-6s, last frame=next first, cut on movement. Only pose/expression change.",
  "4) SOUND: one voice (bright alto, rasp, 150wpm), all lines one session, ≤12 words/shot, lip-sync after picture lock; tone -38dB, music -18dB under voice, SFX on beats.",
  "5) QC/EXPORT: reject drift (hairpin, coat, face, proportions); deflicker, inpaint hands/eyes, upscale 2x, 24fps, H.264 1080x1920, -14 LUFS. FIX: face→ref+0.1; flicker→less motion; lips→shorter line.",
].join("\n");

// Refuse anything the gate would reject: 1-1000 non-blank chars.
if (entry.trim().length < 1 || entry.length > 1000) {
  throw new Error(`formula is ${entry.length} chars; gate needs 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length} chars)`);
