import { createReadStream, createWriteStream } from 'node:fs';
import { readFile, mkdir, stat, rename, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';

const root = process.cwd();
const manifest = JSON.parse(await readFile(path.join(root, 'assets/video-parts/manifest.json'), 'utf8'));
for (const video of manifest) {
  const output = path.join(root, 'public/videos', video.filename);
  await mkdir(path.dirname(output), { recursive: true });
  const temporary = output + '.partial';
  const digest = createHash('sha256');
  async function* bytes() {
    for (const part of video.parts) {
      for await (const buffer of createReadStream(path.join(root, 'assets/video-parts', part))) {
        digest.update(buffer);
        yield buffer;
      }
    }
  }
  try {
    await pipeline(bytes(), createWriteStream(temporary));
    const actual = await stat(temporary);
    if (actual.size !== video.bytes || digest.digest('hex') !== video.sha256) {
      throw new Error(`Video integrity check failed: ${video.filename}`);
    }
    await rename(temporary, output);
    console.log(`Prepared and verified ${video.filename}`);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}

// Mirror this public short for native byte-range seeking in the chapter player.
// Fall back to the canonical MP4 when an offline build cannot refresh the copy.
{
  const filename = 'prodigal-son-0644e5e829e4.mp4';
  const url = 'https://immanueldigital.com/assets/films/' + filename;
  const output = path.join(root, 'public/videos', filename);
  try {
    await mkdir(path.dirname(output), {recursive: true});
    const response = await fetch(url, {signal: AbortSignal.timeout(30000), redirect: 'error'});
    if (!response.ok || !response.body) throw new Error('Video mirror unavailable');
    const contents = Buffer.from(await response.arrayBuffer());
    if (contents.length !== 23490524 || createHash('sha256').update(contents).digest('hex') !== '0644e5e829e49052025bd06870fb6f5f62a4208d9f9e7d5991cf5bea28dff604') throw new Error('Unexpected video content');
    const { writeFile } = await import('node:fs/promises');
    await writeFile(output + '.partial', contents);
    await rename(output + '.partial', output);
    console.log('Prepared and verified ' + filename);
  } catch (error) {
    await rm(output + '.partial', {force: true});
    console.warn('Using canonical stream for this build.', error.message);
  }
}
