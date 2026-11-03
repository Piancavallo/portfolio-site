import fs from 'fs';
import { execSync } from 'child_process';

const transcript =
  'C:/Users/conne/.cursor/projects/c-Users-conne-Documents-github-Portfolio-website-portfolio/agent-transcripts/84fbcd45-f5a1-4862-9fbb-915413946fb9/84fbcd45-f5a1-4862-9fbb-915413946fb9.jsonl';
const out = 'c:/Users/conne/Documents/github/Portfolio_website/portfolio/src/components/PortfolioMap.tsx';
const lines = fs.readFileSync(transcript, 'utf8').split('\n').filter(Boolean);

// Start from git HEAD (pre-session base may match early patches better)
let content = execSync('git show HEAD:src/components/PortfolioMap.tsx', {
  cwd: 'c:/Users/conne/Documents/github/Portfolio_website/portfolio',
  encoding: 'utf8',
});

let applied = 0;
let missed = 0;
const missedSamples = [];

for (const line of lines) {
  const o = JSON.parse(line);
  if (o.role !== 'assistant') continue;
  for (const c of o.message?.content ?? []) {
    if (c.type !== 'tool_use' || c.name !== 'StrReplace') continue;
    if (!(c.input?.path ?? '').includes('PortfolioMap.tsx')) continue;
    const oldStr = c.input?.old_string;
    const newStr = c.input?.new_string;
    if (!oldStr) continue;
    if (!content.includes(oldStr)) {
      missed++;
      if (missedSamples.length < 5) missedSamples.push(oldStr.slice(0, 80));
      continue;
    }
    content = c.input?.replace_all
      ? content.split(oldStr).join(newStr)
      : content.replace(oldStr, newStr);
    applied++;
  }
}

fs.writeFileSync(out, content);
console.log({ applied, missed, len: content.length });
console.log('flags', {
  GalleryPopoutDialog: content.includes('GalleryPopoutDialog'),
  albumImages: content.includes('albumImages'),
  bindPinTooltip: content.includes('bindPinTooltip'),
  previewIndex: content.includes('previewIndex'),
  expandMode: content.includes('expandMode'),
  useESTClock: content.includes('useESTClock'),
  slidePanel: content.includes('Slide-in panel'),
});
if (missedSamples.length) console.log('missed samples:', missedSamples);
