import { readdir, readFile, lstat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export async function verifySite(root, { allowPreview = false } = {}) {
  const release = JSON.parse(await readFile(path.join(root, 'release.json'), 'utf8'));
  if (release.preview && !allowPreview)
    throw Error('Unreviewed translation preview cannot be published');
  if (release.version !== 1 || !Array.isArray(release.files))
    throw Error('Invalid release manifest');
  const allowed = new Map(release.files.map((f) => [f.path, f.sha256]));
  if (allowed.size !== release.files.length) throw Error('Duplicate manifest entries');
  const found = [];
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name),
        rel = path.relative(path.join(root, 'site'), f).split(path.sep).join('/');
      if ((await lstat(f)).isSymbolicLink()) throw Error('Symlink in public site');
      if (e.isDirectory()) {
        if (
          /(^|\/)(?:admin|api|preview|\.cms|\.git|node_modules|research|distribution)(\/|$)/i.test(
            rel,
          )
        )
          throw Error('Private route/directory exported: ' + rel);
        await walk(f);
      } else {
        if (
          /(?:^|\/)(?:\.env[^/]*|.*\.sqlite(?:-wal|-shm)?|.*\.map|.*\.log|status\.json|draft[^/]*|[^/]*\.zip)$/.test(
            rel,
          )
        )
          throw Error('Private file exported: ' + rel);
        const data = await readFile(f);
        if (createHash('sha256').update(data).digest('hex') !== allowed.get(rel))
          throw Error('Unlisted or changed file: ' + rel);
        if (
          /\.(?:html|txt|json|js)$/.test(rel) &&
          /(?:"(?:password_hash|token_hash|privateNotes|private_notes|draft_json|published_json)"\s*:|sk-(?:proj-)?[A-Za-z0-9_-]{30,}|sb_secret_[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,})/.test(
            data.toString(),
          )
        )
          throw Error('Private data signature: ' + rel);
        found.push(rel);
      }
    }
  }
  await walk(path.join(root, 'site'));
  if (found.length !== allowed.size) throw Error('Missing public files');
  if (!found.includes('index.html')) throw Error('Missing index.html');
  for (const c of release.contents)
    if (!found.includes('read/' + c.slug + '/index.html'))
      throw Error('Missing article: ' + c.slug);
  for (const edition of release.editions || []) {
    if (!['', 'en/'].includes(edition.prefix)) throw Error('Unsupported edition path');
    for (const c of edition.contents)
      if (!found.includes(edition.prefix + 'read/' + c.slug + '/index.html'))
        throw Error('Missing translated article: ' + c.slug);
  }
  return { files: found.length, contents: release.contents.length };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  console.log(await verifySite(path.resolve(process.argv[2] || '.')));
