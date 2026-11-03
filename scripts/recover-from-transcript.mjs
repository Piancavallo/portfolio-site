import fs from 'fs';
import path from 'path';

const transcript =
  'C:/Users/conne/.cursor/projects/c-Users-conne-Documents-github-Portfolio-website-portfolio/agent-transcripts/84fbcd45-f5a1-4862-9fbb-915413946fb9/84fbcd45-f5a1-4862-9fbb-915413946fb9.jsonl';
const repo = path.resolve('c:/Users/conne/Documents/github/Portfolio_website/portfolio');
const lines = fs.readFileSync(transcript, 'utf8').split('\n').filter(Boolean);

const watch = new Set([
  'src/pages/index.astro',
  'src/components/media/AlbumGallery.tsx',
  'src/components/media/GalleryPopoutDialog.tsx',
  'src/components/home/HomePopout.tsx',
  'src/utils/loadImageAlbum.ts',
  'src/components/PortfolioMap.tsx',
]);

function getRel(filePath) {
  if (!filePath) return null;
  const normalized = filePath.replace(/\\/g, '/');
  const marker = '/portfolio/';
  const idx = normalized.toLowerCase().indexOf(marker);
  if (idx < 0) return null;
  return normalized.slice(idx + marker.length);
}

const files = new Map();

for (const line of lines) {
  let o;
  try {
    o = JSON.parse(line);
  } catch {
    continue;
  }
  if (o.role !== 'assistant') continue;
  for (const c of o.message?.content ?? []) {
    if (c.type !== 'tool_use' || c.name !== 'Write') continue;
    const rel = getRel(c.input?.path);
    if (!rel || !watch.has(rel)) continue;
    const contents = c.input?.contents ?? '';
    if (!files.has(rel) || contents.length >= files.get(rel).length) {
      files.set(rel, contents);
    }
  }
}

let applied = 0;
let missed = 0;

for (const line of lines) {
  let o;
  try {
    o = JSON.parse(line);
  } catch {
    continue;
  }
  if (o.role !== 'assistant') continue;
  for (const c of o.message?.content ?? []) {
    if (c.type !== 'tool_use' || c.name !== 'StrReplace') continue;
    const rel = getRel(c.input?.path);
    if (!rel || !watch.has(rel) || !files.has(rel)) continue;
    const oldStr = c.input?.old_string;
    const newStr = c.input?.new_string;
    if (!oldStr) continue;
    let cur = files.get(rel);
    if (!cur.includes(oldStr)) {
      missed++;
      continue;
    }
    cur = c.input?.replace_all ? cur.split(oldStr).join(newStr) : cur.replace(oldStr, newStr);
    files.set(rel, cur);
    applied++;
  }
}

for (const [rel, content] of files) {
  const full = path.join(repo, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
  console.log(
    'WROTE',
    rel,
    content.length,
    [
      content.includes('portrait-link__hover-label') && 'hover',
      content.includes('portrait-links') && 'icons',
      content.includes('imageReady') && 'imageReady',
      content.includes('GalleryPopoutDialog') && 'galleryDialog',
      content.includes('expandMode') && 'expandMode',
      content.includes('imagesFromGlob') && 'imagesFromGlob',
    ]
      .filter(Boolean)
      .join(',')
  );
}

console.log('StrReplace applied', applied, 'missed', missed);
