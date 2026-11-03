import fs from 'fs';

const transcript =
  'C:/Users/conne/.cursor/projects/c-Users-conne-Documents-github-Portfolio-website-portfolio/agent-transcripts/84fbcd45-f5a1-4862-9fbb-915413946fb9/84fbcd45-f5a1-4862-9fbb-915413946fb9.jsonl';
const repo = 'c:/Users/conne/Documents/github/Portfolio_website/portfolio';

function recover(rel, seedFilter) {
  const out = `${repo}/${rel}`;
  const lines = fs.readFileSync(transcript, 'utf8').split('\n').filter(Boolean);
  let content = null;
  for (const line of lines) {
    const o = JSON.parse(line);
    if (o.role !== 'assistant') continue;
    for (const c of o.message?.content ?? []) {
      if (c.type !== 'tool_use' || c.name !== 'Write') continue;
      if (!(c.input?.path ?? '').includes(rel.replace(/\//g, '\\').split('\\').pop())) continue;
      const t = c.input?.contents ?? '';
      if (seedFilter(t)) content = t;
    }
  }
  if (!content) return null;
  let applied = 0;
  for (const line of lines) {
    const o = JSON.parse(line);
    if (o.role !== 'assistant') continue;
    for (const c of o.message?.content ?? []) {
      if (c.type !== 'tool_use' || c.name !== 'StrReplace') continue;
      if (!(c.input?.path ?? '').includes(rel.split('/').pop())) continue;
      const oldStr = c.input?.old_string;
      const newStr = c.input?.new_string;
      if (!oldStr || !content.includes(oldStr)) continue;
      content = c.input?.replace_all
        ? content.split(oldStr).join(newStr)
        : content.replace(oldStr, newStr);
      applied++;
    }
  }
  fs.mkdirSync(out.substring(0, out.lastIndexOf('/')), { recursive: true });
  fs.writeFileSync(out, content);
  return { applied, len: content.length, content };
}

const home = recover('src/components/home/HomePopout.tsx', (t) => t.includes('HomePopout'));
console.log('HomePopout', home);

// PortfolioMap: seed from current file on disk
const mapPath = `${repo}/src/components/PortfolioMap.tsx`;
let mapContent = fs.readFileSync(mapPath, 'utf8');
const lines = fs.readFileSync(transcript, 'utf8').split('\n').filter(Boolean);
let mapApplied = 0;
let mapMissed = 0;
for (const line of lines) {
  const o = JSON.parse(line);
  if (o.role !== 'assistant') continue;
  for (const c of o.message?.content ?? []) {
    if (c.type !== 'tool_use' || c.name !== 'StrReplace') continue;
    if (!(c.input?.path ?? '').includes('PortfolioMap.tsx')) continue;
    const oldStr = c.input?.old_string;
    const newStr = c.input?.new_string;
    if (!oldStr || !mapContent.includes(oldStr)) {
      mapMissed++;
      continue;
    }
    mapContent = c.input?.replace_all
      ? mapContent.split(oldStr).join(newStr)
      : mapContent.replace(oldStr, newStr);
    mapApplied++;
  }
}
fs.writeFileSync(mapPath, mapContent);
console.log('PortfolioMap', { mapApplied, mapMissed, len: mapContent.length, gallery: mapContent.includes('GalleryPopoutDialog'), expandMode: mapContent.includes('expandMode') });
