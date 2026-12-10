#!/usr/bin/env node
/**
 * Renders the resume PDF and the Open Graph images from src/data/*.ts with headless Chromium.
 *
 *   npm run resume
 *
 * Outputs (committed, served from /public):
 *   public/resume/Mohamed-El-Korchi-Resume.pdf
 *   public/og.png, public/og-tracking-platform.png, public/og-firebridge.png, public/og-docker-inspector.png
 *   public/favicon.ico, public/apple-touch-icon.png (from public/favicon.svg)
 *
 * Needs Chrome/Chromium. Set CHROME_PATH if it isn't found automatically.
 * Node ≥ 22.18 imports the .ts data files directly (type stripping).
 */
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { chromium } from 'playwright-core';
import { site, experience, education } from '../src/data/profile.ts';
import { contact, headline, summary, projects, resumeSkills, resumeCredentials, spokenLanguages } from '../src/data/resume.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    join(homedir(), '.local/bin/google-chrome'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];
  const found = candidates.find((p) => p && existsSync(p));
  if (!found) throw new Error('Chrome not found: set CHROME_PATH=/path/to/chrome');
  return found;
}

const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(require.resolve(`${pkg}/files/${file}`)).toString('base64')}`;
// The Open Graph cards use the site's typeface (Mona Sans, variable weight).
const fonts = `
  @font-face { font-family: Mona; font-weight: 200 900; src: url(${font('@fontsource-variable/mona-sans', 'mona-sans-latin-wght-normal.woff2')}) format('woff2'); }
`;
/*
 * The PDF uses static font files (scripts/fonts, SIL OFL 1.1, from the official geist package).
 * Chrome embeds a variable font as Type 3 glyph procedures, and text extracted from those loses
 * the spaces in bold lines ("MohamedElKorchi"), which breaks applicant tracking systems. Static
 * fonts are embedded as TrueType with real space characters, so every parser reads clean text.
 */
const staticFont = (file) => `data:font/woff2;base64,${readFileSync(join(root, 'scripts/fonts', file)).toString('base64')}`;
const pdfFonts = `
  @font-face { font-family: Geist; font-weight: 400; src: url(${staticFont('Geist-Regular.woff2')}) format('woff2'); }
  @font-face { font-family: Geist; font-weight: 600; src: url(${staticFont('Geist-SemiBold.woff2')}) format('woff2'); }
  @font-face { font-family: Mono; font-weight: 400; src: url(${staticFont('GeistMono-Regular.woff2')}) format('woff2'); }
  @font-face { font-family: Mono; font-weight: 500; src: url(${staticFont('GeistMono-Medium.woff2')}) format('woff2'); }
  @font-face { font-family: Mono; font-weight: 600; src: url(${staticFont('GeistMono-SemiBold.woff2')}) format('woff2'); }
`;
/** Keeps hyphenated words (exactly-once, data-quality) on one line for ATS parsers. */
const keepHyphens = (html) => html.replace(/(\S+-\S+)/g, '<span style="white-space:nowrap">$1</span>');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------------- Resume ---------------- */
const resumeHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(site.name)} | Data Engineer | Resume</title>
<style>${pdfFonts}
  @page { size: A4; margin: 13mm 14mm 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.3pt/1.42 Geist, sans-serif; color: #141a26; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }
  header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; padding-bottom: 9px; border-bottom: 2px solid #141a26; }
  h1 { font: 600 24pt/1 Geist, sans-serif; margin: 0; } /* no negative tracking: parsers would lose the word spaces */
  .role { font: 600 10.5pt Geist, sans-serif; color: #2448e0; margin-top: 5px; white-space: nowrap; }
  .contact { flex: none; text-align: right; font-size: 8.4pt; color: #3a4354; line-height: 1.5; white-space: nowrap; }
  h2 { font: 600 8pt Mono, monospace; letter-spacing: .1em; text-transform: uppercase; color: #2448e0; margin: 13px 0 6px; display: flex; align-items: center; gap: 8px; }
  h2::after { content: ''; flex: 1; height: 1px; background: #dcdfe5; }
  p { margin: 0; }
  .summary { color: #2b3344; }
  .item { margin-bottom: 8px; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
  .title { font-weight: 600; font-size: 9.8pt; }
  .title .org { color: #2448e0; }
  .date { font: 500 7.8pt Mono, monospace; color: #5b6577; white-space: nowrap; }
  .meta { font-size: 8.3pt; color: #5b6577; }
  .stack { font: 7.6pt/1.45 Mono, monospace; color: #5b6577; margin-top: 1px; }
  ul { margin: 3px 0 0; padding-left: 13px; }
  li { margin: 1.5px 0; color: #2b3344; }
  li::marker { color: #2448e0; }
  .skills { display: grid; grid-template-columns: 128px 1fr; gap: 2.5px 10px; }
  .skills dt { font-weight: 600; }
  .skills dd { margin: 0; color: #2b3344; }
  .compact .item { margin-bottom: 3px; }
  .compact .meta { display: inline; }
</style></head><body>
<header>
  <div><h1>${esc(site.name)}</h1><div class="role">${esc(headline)}</div></div>
  <div class="contact">
    ${esc(site.location)} | ${esc(contact.mobility)}<br>
    ${esc(contact.phone)} | <a href="mailto:${esc(site.email)}">${esc(site.email)}</a><br>
    <a href="${esc(site.url)}">${esc(contact.website)}</a> | <a href="${esc(site.github)}">${esc(contact.github)}</a><br>
    <a href="${esc(site.linkedin)}">${esc(contact.linkedin)}</a>
  </div>
</header>

<h2>Summary</h2>
<p class="summary">${keepHyphens(esc(summary))}</p>

<h2>Work Experience</h2>
${experience.filter((job) => job.resume !== false).map((job) => `<div class="item">
  <div class="row"><span class="title">${esc(job.role)} | <span class="org">${esc(job.company)}</span> <span class="meta">| ${esc(job.place)}</span></span><span class="date">${esc(job.period)}</span></div>
  <div class="stack">${esc(job.stack.join(', '))}</div>
  <ul>${job.points.map((p) => `<li>${keepHyphens(esc(p))}</li>`).join('')}</ul>
</div>`).join('')}

<h2>Projects</h2>
${projects.map((p) => `<div class="item">
  <div class="title">${esc(p.name)}</div>
  <div class="meta">${esc(p.role)} | <a href="https://${esc(p.link)}">${esc(p.link)}</a></div>
  <div class="stack">${esc(p.stack)}</div>
  <ul>${p.points.map((pt) => `<li>${keepHyphens(esc(pt))}</li>`).join('')}</ul>
</div>`).join('')}

<h2>Technical Skills</h2>
<dl class="skills">${resumeSkills.map((s) => `<dt>${esc(s.group)}</dt><dd>${esc(s.items)}</dd>`).join('')}</dl>

<div class="compact">
  <h2>Education</h2>
  ${education.map((e) => `<div class="item"><div class="row"><span><span class="title">${esc(e.degree)}</span> <span class="meta">| ${esc(e.school)}</span></span><span class="date">${esc(e.period)}</span></div>${e.thesis ? `<div class="meta" style="display:block">Thesis: ${esc(e.thesis)}</div>` : ''}</div>`).join('')}
  <h2>Certifications</h2>
  ${resumeCredentials.map((c) => `<div class="item"><span class="title">${esc(c.name)}</span> <span class="meta">| ${esc(c.issuer)}</span></div>`).join('')}
  <h2>Languages</h2>
  <p>${esc(spokenLanguages)}</p>
</div>
</body></html>`;

/* ---------------- Open Graph images (1200×630) ----------------
 * The site's dark surface: lit from above, hairline rails at the content edges, one typeface, the
 * data-merge mark. The homepage card carries the pattern from the first screen (Ingest, Validate,
 * Store, Serve); case-study cards carry the system's status instead (green dot = live data).
 */
const mark = (h) => `<svg height="${h}" viewBox="4 5 24 22"><path d="M13 10.5c3.5 0 2.5 5.5 6 5.5M13 21.5c3.5 0 2.5-5.5 6-5.5" fill="none" stroke="#8a8a96" stroke-width="1.8" stroke-linecap="round"/><rect x="6" y="7" width="7" height="7" rx="2" fill="#ededf0"/><rect x="6" y="18" width="7" height="7" rx="2" fill="#ededf0"/><rect x="19" y="12.5" width="7" height="7" rx="2" fill="#3ccf8e"/></svg>`;
const stages = [['Ingest', '#7ea2ff'], ['Validate', '#ab98f5'], ['Store', '#f0b24a'], ['Serve', '#3ccf8e']];
const pipeline = `<div class="pipe">${stages.map(([name, tone], i) => `${i ? '<i></i>' : ''}<span${i === stages.length - 1 ? ' class="out"' : ''}><b style="background:${tone}"></b>${name}</span>`).join('')}</div>`;

const ogTemplate = ({ title, subtitle, foot, status }) => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
  * { box-sizing: border-box; margin: 0; }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; color: #ededf0; font-family: Mona, sans-serif;
    background: linear-gradient(180deg, #17181c 0, #0e0e11 55%, #0b0b0d 100%); -webkit-font-smoothing: antialiased; }
  .rail { position: absolute; top: 0; bottom: 0; width: 1px; background: #232328; }
  .wrap { position: absolute; inset: 0; padding: 54px 80px 56px; display: flex; flex-direction: column; }
  .top { display: flex; justify-content: space-between; align-items: center; }
  .brand { display: flex; align-items: center; gap: 14px; font-size: 26px; font-weight: 600; letter-spacing: -.015em; }
  .status { display: inline-flex; align-items: center; gap: 10px; font-size: 22px; font-weight: 500; color: #3ccf8e; }
  .status::before { content: ''; width: 10px; height: 10px; border-radius: 99px; background: currentColor; }
  .status.neutral { color: #a8a8b3; }
  h1 { margin-top: auto; max-width: 1010px; font-size: 74px; line-height: 1.05; font-weight: 600; letter-spacing: -.045em; }
  p { margin-top: 22px; max-width: 940px; font-size: 27px; line-height: 1.42; color: #a8a8b3; }
  .foot { margin-top: 40px; padding-top: 24px; border-top: 1px solid #232328; display: flex; justify-content: space-between; align-items: center; font-size: 22px; font-weight: 500; color: #8a8a96; }
  .pipe { display: flex; align-items: center; }
  .pipe span { display: inline-flex; align-items: center; gap: 9px; padding: 8px 14px; border: 1px solid #2f2f35; border-radius: 10px; background: #141417; color: #ededf0; font-size: 18px; font-weight: 600; }
  .pipe span.out { border-color: rgba(60, 207, 142, .55); }
  .pipe b { width: 8px; height: 8px; border-radius: 99px; }
  .pipe i { width: 20px; height: 1.5px; background: #2f2f35; }
</style></head><body><div class="rail" style="left:40px"></div><div class="rail" style="right:40px"></div><div class="wrap">
  <div class="top"><div class="brand">${mark(30)}Mohamed El Korchi</div>${status ? `<span class="status${status.neutral ? ' neutral' : ''}">${status.label}</span>` : ''}</div>
  <h1>${title}</h1>
  <p>${subtitle}</p>
  <div class="foot"><span>${foot}</span>${status ? '' : pipeline}</div>
</div></body></html>`;

const ogs = [
  { file: 'og.png', title: 'I make messy, real&#8209;world data trustworthy, then build AI on&nbsp;it.', subtitle: 'Data engineer in Agadir, Morocco. I design, build and run data and AI platforms end to end.', foot: 'mohamedelkorchi.com' },
  { file: 'og-tracking-platform.png', status: { label: 'In production' }, title: 'Tracking &amp; Schedules Platform', subtitle: 'One real-time API over 24 shipping carriers and IoT trackers: normalised, cached, load-tested and monitored end to end. Built at Freshtrack.', foot: 'mohamedelkorchi.com/work/tracking-platform' },
  { file: 'og-firebridge.png', status: { label: 'Live' }, title: 'FIREBRIDGE', subtitle: '666.9M NASA satellite fire records, archived, audited and served as one comparable fire history. NASA Space Apps Challenge 2026.', foot: 'mohamedelkorchi.com/work/firebridge' },
  { file: 'og-docker-inspector.png', status: { label: 'Open source', neutral: true }, title: 'Docker Inspector', subtitle: 'A flight recorder for your containers: crash diagnosis, 7-day history and configuration audits for Docker on Linux.', foot: 'mohamedelkorchi.com/work/docker-inspector' },
];

// Icons are rendered from public/favicon.svg, the single source of the browser-tab icon.
const faviconSvg = readFileSync(join(root, 'public/favicon.svg'), 'utf8');
const iconHtml = (size, svg) => `<!doctype html><html><head><style>html,body{margin:0;background:transparent}img{display:block;width:${size}px;height:${size}px}</style></head><body><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`;

/** Packs PNG images into a .ico file (PNG-compressed entries, supported by every current browser). */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const dir = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(data.length, 8); e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...dir, ...pngs.map((p) => p.data)]);
}

/* ---------------- Render ---------------- */
const browser = await chromium.launch({ executablePath: findChrome() });
try {
  const page = await browser.newPage();

  const atsHtml = resumeHtml.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-');
  await page.setContent(atsHtml, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  mkdirSync(join(root, 'public/resume'), { recursive: true });
  const pdfPath = join(root, 'public/resume/Mohamed-El-Korchi-Resume.pdf');
  await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  if (process.env.RESUME_HTML) writeFileSync(process.env.RESUME_HTML, atsHtml);
  console.log('✓', pdfPath);

  await page.setViewportSize({ width: 1200, height: 630 });
  for (const og of ogs) {
    await page.setContent(ogTemplate(og), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(root, 'public', og.file) });
    console.log('✓', `public/${og.file}`);
  }

  // favicon.ico (16/32/48) for browsers and tools that request it directly.
  const pngs = [];
  for (const size of [16, 32, 48]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(iconHtml(size, faviconSvg), { waitUntil: 'load' });
    pngs.push({ size, data: await page.screenshot({ omitBackground: true }) });
  }
  writeFileSync(join(root, 'public/favicon.ico'), ico(pngs));
  console.log('✓ public/favicon.ico');

  // Apple touch icon: full-bleed square (iOS applies its own rounded mask).
  await page.setViewportSize({ width: 180, height: 180 });
  await page.setContent(iconHtml(180, faviconSvg.replace('rx="8"', 'rx="0"')), { waitUntil: 'load' });
  await page.screenshot({ path: join(root, 'public/apple-touch-icon.png') });
  console.log('✓ public/apple-touch-icon.png');
} finally {
  await browser.close();
}
