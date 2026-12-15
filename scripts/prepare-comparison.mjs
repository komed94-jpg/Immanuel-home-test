// The comparison only needs the home loop. Skip the normal DB migration and
// assembling the unrelated video library in this isolated preview.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const folder = 'assets/video-parts';
const videos = JSON.parse(await readFile(join(folder, 'manifest.json'), 'utf8'));
const hero = videos.find(video => video.filename === 'hero-city-cross-orbit-smooth.mp4');
const data = Buffer.concat(await Promise.all(hero.parts.map(part => readFile(join(folder, part)))));
if (data.length !== hero.bytes || createHash('sha256').update(data).digest('hex') !== hero.sha256) {
  throw new Error('Home movie failed the integrity check');
}
await writeFile(join('public/videos', hero.filename), data);
