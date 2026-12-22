// Turns recorded frames into a Help Center video: public/help/clips/<name>.mp4 and its <name>.webp poster.
// Usage: node clip.mjs <frames folder from harness/shoot.mjs> <name> [poster second]
// Frames can change height (the Coach widget grows); they sit top-aligned on one white canvas.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [dir, name, posterAt] = process.argv.slice(2);
if (!dir || !/^[a-z0-9-]+$/.test(name || '')) {
  console.error('usage: node clip.mjs <frames folder> <name> [poster second]');
  process.exit(2);
}
const { fps } = JSON.parse(fs.readFileSync(path.join(dir, 'reel.json'), 'utf8'));
const files = fs.readdirSync(dir).filter((f) => /^f_\d+\.png$/.test(f)).sort().map((f) => path.join(dir, f));
if (!files.length) throw new Error(`no frames in ${dir}`);

const PAD = 24;
const sizes = await Promise.all(files.map(async (f) => sharp(f).metadata()));
const even = (n) => Math.ceil(n / 2) * 2;
const width = even(Math.max(...sizes.map((s) => s.width)) + PAD * 2);
const height = even(Math.max(...sizes.map((s) => s.height)) + PAD * 2);
const frame = (f) => sharp({ create: { width, height, channels: 3, background: '#ffffff' } }).composite([{ input: f, left: PAD, top: PAD }]);

const out = path.join('public/help/clips', name);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${width}x${height}`, '-r', String(fps), '-i', '-',
  '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
const closed = once(ff, 'close');
for (let i = 0; i < files.length; i += 8) {
  for (const buf of await Promise.all(files.slice(i, i + 8).map((f) => frame(f).removeAlpha().raw().toBuffer()))) {
    if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
  }
}
ff.stdin.end();
const [code] = await closed;
if (code) throw new Error('ffmpeg failed');
// The poster shows while the video loads, and to people who turned motion off, so it should show the finished state.
const at = posterAt === undefined ? files.length - 1 : Math.min(files.length - 1, Math.round(Number(posterAt) * fps));
await sharp(await frame(files[at]).png().toBuffer()).webp({ quality: 92 }).toFile(`${out}.webp`);
console.log(`${out}.mp4 ${width}x${height} ${(files.length / fps).toFixed(1)}s ${Math.round(fs.statSync(`${out}.mp4`).size / 1024)} KB`);
