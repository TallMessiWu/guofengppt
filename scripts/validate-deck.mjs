#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node validate-deck.mjs <index.html>');
  process.exit(2);
}

const absolute = resolve(file);
const html = readFileSync(absolute, 'utf8');
const clean = html.replace(/<!--\[\s\S]*?-->/g, '');
const errors = [];
const warnings = [];

const ORIGINAL_CLOUD_SHA256 = '6871ce9b130fde85d7fe9e26b83b5b3707346fd931a838ece5d79aac0a12dbf9';

const requiredTokens = [
  '--paper:#F2E7C6', '--ink:#2A1D10', '--zhu:#9E1F23', '--gold-lt:#EAC86C',
  '--serif:"Noto Serif SC"', '--brush:"Ma Shan Zheng"', '--mono:"JetBrains Mono"',
];
for (const token of requiredTokens) {
  if (!html.includes(token)) errors.push(`Missing or changed golden style token: ${token}`);
}

const cloudUri = html.match(/const\s+CLOUD_URI\s*=\s*"([^"]+)"/)?.[1];
if (!cloudUri) {
  errors.push('Missing original CLOUD_URI auspicious-cloud background asset.');
} else {
  const cloudHash = createHash('sha256').update(cloudUri).digest('hex');
  if (cloudHash !== ORIGINAL_CLOUD_SHA256) {
    errors.push(`CLOUD_URI fingerprint changed (${cloudHash}); restore the original auspicious-cloud vector.`);
  }
}
if (!/<svg\b[^>]*class="[^"]*\bcloud\b[^"]*"/i.test(html)) {
  errors.push('Missing the standalone original cloud SVG on the cover or a hero page.');
}
if (html.includes('function cloudPath(')) {
  errors.push('Simplified Bezier cloudPath detected; use the original CLOUD_URI vector pattern instead.');
}
for (const cloudToken of ["globalCompositeOperation='source-in'", 'cloudTileW*.22']) {
  if (!html.includes(cloudToken)) errors.push(`Missing original cloud tiling behavior: ${cloudToken}`);
}

if (/\[必填\]/.test(html)) errors.push('Required placeholder [必填] remains in the deck.');
if (!/<title>[^<]+<\/title>/.test(html)) errors.push('Missing non-empty <title>.');
if (!/<body\b[^>]*data-deck-label="[^"]+"/.test(html)) errors.push('Missing body[data-deck-label].');

const slideRe = /<section\b[^>]*class="[^"]*\bslide\b[^"]*"[^>]*>[\s\S]*?<\/section>/g;
const slides = [...clean.matchAll(slideRe)].map((match, index) => {
  const tag = match[0].match(/^<section\b[^>]*>/)?.[0] ?? '';
  const cls = tag.match(/class="([^"]+)"/)?.[1] ?? '';
  const layout = tag.match(/data-layout="([^"]+)"/)?.[1];
  const title = tag.match(/data-title="([^"]+)"/)?.[1];
  return { index: index + 1, html: match[0], tag, cls, layout, title };
});

if (slides.length < 3) errors.push(`Only ${slides.length} slide(s) found; a usable deck needs at least 3.`);

const allowedLayouts = new Set(Array.from({ length: 20 }, (_, i) => `G${String(i + 1).padStart(2, '0')}`));
const layoutSignals = new Map([
  ['G13', 'statement'], ['G14', 'compare-grid'], ['G15', 'process-flow'],
  ['G16', 'image-hero'], ['G17', 'image-grid'], ['G18', 'system-map'],
  ['G19', 'concept-grid'], ['G20', 'analysis-grid'],
]);
let activeCount = 0;
for (const slide of slides) {
  if (!slide.layout) errors.push(`Slide ${slide.index}: missing data-layout.`);
  else if (!allowedLayouts.has(slide.layout)) errors.push(`Slide ${slide.index}: unknown data-layout="${slide.layout}".`);
  if (!slide.title?.trim()) errors.push(`Slide ${slide.index}: missing data-title.`);

  const light = /\blight\b/.test(slide.cls);
  const dark = /\bdark\b/.test(slide.cls);
  if (light === dark) errors.push(`Slide ${slide.index}: class must contain exactly one of light or dark.`);
  if (/\bis-active\b/.test(slide.cls)) activeCount += 1;

  const revealCount = (slide.html.match(/\brv\b/g) ?? []).length;
  if (revealCount < 3) warnings.push(`Slide ${slide.index}: only ${revealCount} reveal node(s); aim for at least 3.`);

  const expectedSignal = layoutSignals.get(slide.layout);
  if (expectedSignal && !slide.html.includes(expectedSignal)) {
    warnings.push(`Slide ${slide.index}: ${slide.layout} normally includes .${expectedSignal}; confirm the custom structure is intentional.`);
  }

  if (/align-self\s*:\s*end/i.test(slide.html)) warnings.push(`Slide ${slide.index}: align-self:end may collide with the footer safe zone.`);
  if (/<(?:img|source)\b[^>]*(?:src|srcset)="(?:file:\/\/|[A-Za-z]:\\)/i.test(slide.html)) {
    errors.push(`Slide ${slide.index}: contains an absolute local image path; use images/... relative paths.`);
  }
}

if (activeCount !== 1) errors.push(`Expected exactly one is-active slide, found ${activeCount}.`);
if (slides[0]) {
  if (slides[0].layout !== 'G01' || !/\bcover\b/.test(slides[0].cls) || !/\blight\b/.test(slides[0].cls) || !/\bis-active\b/.test(slides[0].cls)) {
    errors.push('First slide must be G01 cover light is-active.');
  }
}
if (slides.at(-1)) {
  const last = slides.at(-1);
  if (last.layout !== 'G12' || !/\bclosing\b/.test(last.cls) || !/\bdark\b/.test(last.cls)) {
    errors.push('Last slide must be G12 closing dark.');
  }
}

for (let i = 2; i < slides.length; i += 1) {
  const themes = slides.slice(i - 2, i + 1).map((s) => /\bdark\b/.test(s.cls) ? 'dark' : 'light');
  if (new Set(themes).size === 1) errors.push(`Slides ${i - 1}-${i + 1}: three consecutive ${themes[0]} pages break the required rhythm.`);
}

if (slides.length >= 8) {
  const darkCount = slides.filter((s) => /\bdark\b/.test(s.cls)).length;
  if (darkCount < 2) errors.push(`Deck has ${slides.length} slides but only ${darkCount} dark slide(s); use at least 2.`);
}

const emojiMatches = html.match(/\p{Extended_Pictographic}/gu) ?? [];
if (emojiMatches.length) warnings.push(`Found ${emojiMatches.length} pictographic character(s). Review them and replace emoji icons with Lucide.`);

for (const match of html.matchAll(/<img\b[^>]*src="(images\/[^"]+)"[^>]*>/g)) {
  const imagePath = resolve(dirname(absolute), match[1]);
  if (!existsSync(imagePath)) warnings.push(`Missing local image: ${match[1]}`);
  if (!/\balt="[^"]+"/.test(match[0])) warnings.push(`Image ${match[1]} is missing a useful alt attribute.`);
}

for (const requiredInteraction of ['ArrowRight', "event.key==='Escape'", "event.key==='b'", "touchstart", "wheel"]) {
  if (!html.includes(requiredInteraction)) errors.push(`Missing interaction hook: ${requiredInteraction}`);
}
if (!html.includes('prefers-reduced-motion')) errors.push('Missing prefers-reduced-motion fallback.');
if (!html.includes('lucide.createIcons')) warnings.push('Lucide initialization is missing; functional icons may not render.');

if (warnings.length) {
  console.warn('Warnings:');
  for (const warning of [...new Set(warnings)]) console.warn(`- ${warning}`);
}

if (errors.length) {
  console.error('Guofeng deck validation failed:');
  for (const error of [...new Set(errors)]) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Guofeng deck validation passed: ${slides.length} slide(s).`);
