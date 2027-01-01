// Populate a pinned, public Godot runtime at build time, not a private source repository.
// 9.75 MB range from the official 4.8 release bundle; verify every output byte.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { inflateRawSync, gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
const project = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const target = path.join(project, 'public/web-games/gilgame-survivors/v0.1.0');
const url =
  'https://github.com/godotengine/godot-builds/releases/download/4.8-stable/Godot_v4.8-stable_export_templates.tpz';
const expectedTemplate =
  'db4f4b1b66353f7e33e0f190dc2e608e50970a1995e8ad9628e8d2852e57105a';
const entries = {
  'godot.js':
    'c430d0e8fbfdbb756b1809ef7b5bb5a3131325ed100bd23c8ff9f353129bbd16',
  'godot.wasm':
    'ff9a6dd128625680e56144c68144397c3ae8118f7b4af23ade85e5adee4446e0',
  'godot.audio.worklet.js':
    '5b476a9c9ce642c0ee4256436d1bc31d9c38f868aca0f9a8e2a57c18d2dec2a3',
  'godot.audio.position.worklet.js':
    '9563a71ccf01e408b2ca37f5a0c9945a49f03c24971c3c7b88bc0c8f047a74a9',
};
const sha = (buffer) => createHash('sha256').update(buffer).digest('hex');
const localName = (name) => name.replace(/^godot/, 'index');
const check = (ok, message) => {
  if (!ok) throw new Error(message);
};
async function existingValid() {
  try {
    for (const [name, digest] of Object.entries(entries)) {
      if (sha(await fs.readFile(path.join(target, localName(name)))) !== digest)
        return false;
    }
    return true;
  } catch {
    return false;
  }
}
// Minimal ZIP extraction of the four allowlisted exact file names. No path traversal.
function extract(zip, wanted) {
  let eocd = -1;
  for (let i = zip.length - 22; i >= Math.max(0, zip.length - 65557); i--) {
    if (
      zip.readUInt32LE(i) === 0x06054b50 &&
      i + 22 + zip.readUInt16LE(i + 20) === zip.length
    ) {
      eocd = i;
      break;
    }
  }
  check(eocd >= 0, 'Template ZIP central directory not found');
  let cursor = zip.readUInt32LE(eocd + 16);
  const count = zip.readUInt16LE(eocd + 10);
  for (let i = 0; i < count; i++) {
    check(zip.readUInt32LE(cursor) === 0x02014b50, 'Invalid ZIP entry');
    const method = zip.readUInt16LE(cursor + 10),
      packed = zip.readUInt32LE(cursor + 20),
      size = zip.readUInt32LE(cursor + 24);
    const nameLen = zip.readUInt16LE(cursor + 28),
      extra = zip.readUInt16LE(cursor + 30),
      comment = zip.readUInt16LE(cursor + 32),
      offset = zip.readUInt32LE(cursor + 42);
    const name = zip.toString('utf8', cursor + 46, cursor + 46 + nameLen);
    cursor += 46 + nameLen + extra + comment;
    if (name !== wanted) continue;
    check(zip.readUInt32LE(offset) === 0x04034b50, 'Invalid ZIP local header');
    const start =
      offset +
      30 +
      zip.readUInt16LE(offset + 26) +
      zip.readUInt16LE(offset + 28);
    const data = zip.subarray(start, start + packed);
    check(method === 0 || method === 8, 'Unsupported ZIP compression');
    const out =
      method === 0 ? data : inflateRawSync(data, { maxOutputLength: size });
    check(out.length === size, 'ZIP size mismatch');
    return out;
  }
  throw new Error('Missing pinned runtime ' + wanted);
}
await fs.mkdir(target, { recursive: true });
// Validate game pack and shell consistency even when the engine is already cached.
const html = await fs.readFile(path.join(target, 'index.html'), 'utf8');
const packName = 'index-v0.7.1-r2.pck';
const pckBytes = await fs.readFile(path.join(target, packName));
const pck = { size: pckBytes.length };
check(sha(pckBytes) === 'e299c79f93c179bb68a453457710d19b2605e035e676d1d5e279a38f501b2cd7', 'Published v0.7.1-r2 game pack checksum differs');
check(
  html.includes('"' + packName + '":' + pck.size) &&
    html.includes('"mainPack":"' + packName + '"'),
  'Godot shell/pack sizes differ',
);
if (await existingValid()) {
  console.log('[Godot] verified cached 4.8 runtime');
} else {
  const start = 1123487494,
    end = 1133241880;
  const response = await fetch(url, {
    headers: { Range: `bytes=${start}-${end}` },
    signal: AbortSignal.timeout(90000),
  });
  check(
    response.status === 206 &&
      response.headers.get('content-range') ===
        `bytes ${start}-${end}/1351038273`,
    'Official Godot range response refused or changed',
  );
  const outer = Buffer.from(await response.arrayBuffer());
  check(
    outer.length === end - start + 1 && outer.readUInt32LE(0) === 0x04034b50,
    'Outer ZIP header mismatch',
  );
  const length = outer.readUInt16LE(26),
    extra = outer.readUInt16LE(28);
  check(
    outer.toString('utf8', 30, 30 + length) ===
      'templates/web_nothreads_release.zip',
    'Wrong official ZIP entry',
  );
  const template = inflateRawSync(
    outer.subarray(30 + length + extra, 30 + length + extra + 9688851),
    { maxOutputLength: 9705503 },
  );
  check(
    sha(template) === expectedTemplate,
    'Godot template integrity check failed',
  );
  for (const [name, digest] of Object.entries(entries)) {
    const data = extract(template, name);
    check(
      sha(data) === digest,
      'Godot runtime file integrity check failed: ' + name,
    );
    await fs.writeFile(path.join(target, localName(name)), data);
  }
  console.log('[Godot] installed verified 4.8 single-threaded runtime');
}
check(await existingValid(), 'Runtime verification failed');

// Assemble the verified novel release, reusing the identical Godot 4.8 runtime.
// Parts are committed outside public/; only the complete checked PCK is served.
const horrorTarget = path.join(project, 'public/web-games/gilgame-horror-novels/v0.1.0');
const horrorParts = path.join(project, 'scripts/game-packs/gilgame-horror-novels/v0.2.0');
const horrorName = 'index-v0.2.0.pck';
const horrorPack = Buffer.concat(await Promise.all(
  Array.from({length: 14}, (_, i) => fs.readFile(path.join(horrorParts, 'pack.part-' + String(i).padStart(2, '0'))))
));
check(horrorPack.length === 20769708 && sha(horrorPack) === 'f1e4c7ef0f1cf990649c618ddc36e0e2c171547f25231c7c22dd50b54d867f82', 'Horror novel pack checksum differs');
const horrorHtml = await fs.readFile(path.join(horrorTarget, 'index.html'), 'utf8');
check(horrorHtml.includes('"index-v0.2.0.pck":20769708') && horrorHtml.includes('mainPack:"index-v0.2.0.pck"'), 'Horror novel shell/pack mismatch');
await fs.writeFile(path.join(horrorTarget, horrorName), horrorPack);
for (const [name, digest] of Object.entries(entries)) {
  const runtime = await fs.readFile(path.join(target, localName(name)));
  check(sha(runtime) === digest, 'Horror novel runtime checksum differs');
  await fs.writeFile(path.join(horrorTarget, localName(name)), runtime);
}
console.log('[Godot] verified horror novel v0.2.0 pack and runtime');

// Reconstruct browser-only demos from versioned pack parts. The per-release
// manifest pins the size, part count and SHA-256 of the actual playable PCK.
const demoManifest = JSON.parse(await fs.readFile(path.join(project, 'scripts/game-packs/studio-demos.json'), 'utf8'));
for (const {slug, version, pack, bytes, sha256, parts} of demoManifest) {
  check(/^[a-z0-9-]+$/.test(slug) && /^[a-z0-9.-]+$/.test(version) &&
    /^index(?:-[a-z0-9.-]+)?\.pck$/.test(pack) && Number.isInteger(parts) && parts > 0,
    'Invalid demo manifest');
  const demoTarget = path.join(project, 'public/web-games', slug, 'v0.1.0');
  const source = path.join(project, 'scripts/game-packs', slug, version);
  const compressed = Buffer.concat(await Promise.all(
    Array.from({length: parts}, (_, i) => fs.readFile(path.join(source, 'pack.part-' + String(i).padStart(3, '0'))))
  ));
  const demoPack = gunzipSync(compressed, {maxOutputLength: bytes});
  check(demoPack.length === bytes && sha(demoPack) === sha256, slug + ' pack checksum differs');
  const shell = await fs.readFile(path.join(demoTarget, 'index.html'), 'utf8');
  check(shell.includes('"' + pack + '":' + bytes), slug + ' shell / pack size mismatch');
  await fs.writeFile(path.join(demoTarget, pack), demoPack);
  for (const [name, digest] of Object.entries(entries)) {
    const runtime = await fs.readFile(path.join(target, localName(name)));
    check(sha(runtime) === digest, slug + ' runtime checksum differs');
    await fs.writeFile(path.join(demoTarget, localName(name)), runtime);
  }
  console.log('[Godot] verified ' + slug + ' ' + version + ' pack and runtime');
}
