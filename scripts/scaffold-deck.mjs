#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function usage() {
  console.error('Usage: node scaffold-deck.mjs --output <path/index.html> --title <title> --label <footer label> [--force]');
  process.exit(2);
}

function option(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

const outputArg = option('--output');
const title = option('--title');
const label = option('--label');
const force = process.argv.includes('--force');

if (!outputArg || !title || !label) usage();

const output = resolve(outputArg);
if (existsSync(output) && !force) {
  console.error(`Refusing to overwrite existing file: ${output}`);
  console.error('Pass --force only when overwriting is explicitly intended.');
  process.exit(1);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const template = join(scriptDir, '..', 'assets', 'template.html');
let html = readFileSync(template, 'utf8');

html = html
  .replaceAll('[必填] 演示标题', escapeHtml(title))
  .replaceAll('[必填] 页脚短题', escapeHtml(label));

mkdirSync(dirname(output), { recursive: true });
mkdirSync(join(dirname(output), 'images'), { recursive: true });
writeFileSync(output, html, 'utf8');

console.log(`Created ${output}`);
console.log(`Created ${join(dirname(output), 'images')}`);
console.log('Replace the example slides between SLIDES_HERE_START and SLIDES_HERE_END, then run validate-deck.mjs.');
