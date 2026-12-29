// Reassemble the public film at deployment time so Vercel serves one
// seekable, cacheable MP4 rather than a third-party iframe or separate files.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const partsDir = path.join(root, 'media', 'hosanna-2026-parts');
const output = path.join(root, 'assets', 'hosanna-2026-film.mp4');
const temp = output + '.tmp';
const partCount = 13;
const expectedBytes = 61121482;
const expectedSha256 = '31825f688bad9f65784b0cc05314b1b1165bc26b8ae2bbf63d251fc376471cc6';
const hash = crypto.createHash('sha256');
let fd, written = 0;
try {
  fs.mkdirSync(path.dirname(output), {recursive: true});
  fd = fs.openSync(temp, 'w');
  for (let i = 0; i < partCount; i++) {
    const filename = 'part-' + String(i).padStart(2, '0') + '.bin';
    const buf = fs.readFileSync(path.join(partsDir, filename));
    hash.update(buf);
    let pos = 0;
    while (pos < buf.length) pos += fs.writeSync(fd, buf, pos, buf.length - pos);
    written += buf.length;
  }
  fs.closeSync(fd); fd = undefined;
  if (written !== expectedBytes || hash.digest('hex') !== expectedSha256) {
    throw new Error('Film media integrity check failed; refusing to publish an incomplete video.');
  }
  fs.renameSync(temp, output);
  console.log('Verified and assembled year-in-review film: ' + written + ' bytes.');
  // On hosted builds only, omit the intermediate parts from the published output.
  if (process.env.VERCEL === '1') fs.rmSync(partsDir, {recursive: true, force: true});
} catch (err) {
  if (fd !== undefined) fs.closeSync(fd);
  if (fs.existsSync(temp)) fs.unlinkSync(temp);
  throw err;
}
