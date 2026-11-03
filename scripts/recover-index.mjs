import fs from 'fs';

const transcript =
  'C:/Users/conne/.cursor/projects/c-Users-conne-Documents-github-Portfolio-website-portfolio/agent-transcripts/84fbcd45-f5a1-4862-9fbb-915413946fb9/84fbcd45-f5a1-4862-9fbb-915413946fb9.jsonl';
const out = 'c:/Users/conne/Documents/github/Portfolio_website/portfolio/src/pages/index.astro';
const lines = fs.readFileSync(transcript, 'utf8').split('\n').filter(Boolean);

let content = null;
for (const line of lines) {
  const o = JSON.parse(line);
  if (o.role !== 'assistant') continue;
  for (const c of o.message?.content ?? []) {
    if (c.type !== 'tool_use' || c.name !== 'Write') continue;
    if (!(c.input?.path ?? '').includes('index.astro')) continue;
    const t = c.input?.contents ?? '';
    if (t.includes('design-c') && t.includes('HomePopout')) content = t;
  }
}

if (!content) throw new Error('No seed index.astro found');

let applied = 0;
const missed = [];

for (const line of lines) {
  const o = JSON.parse(line);
  if (o.role !== 'assistant') continue;
  for (const c of o.message?.content ?? []) {
    if (c.type !== 'tool_use' || c.name !== 'StrReplace') continue;
    if (!(c.input?.path ?? '').includes('index.astro')) continue;
    const oldStr = c.input?.old_string;
    const newStr = c.input?.new_string;
    if (!oldStr || !content.includes(oldStr)) {
      missed.push(oldStr?.slice(0, 60));
      continue;
    }
    content = c.input?.replace_all
      ? content.split(oldStr).join(newStr)
      : content.replace(oldStr, newStr);
    applied++;
  }
}

fs.writeFileSync(out, content);
console.log('applied', applied, 'missed', missed.length, 'len', content.length);
console.log('flags', {
  imagesFromGlob: content.includes('imagesFromGlob'),
  portraitLinks: content.includes('portrait-links'),
  hoverLabels: content.includes('portrait-link__hover-label'),
  monterey: content.includes('monterey-aquarium'),
});
