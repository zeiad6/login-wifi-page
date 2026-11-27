#!/usr/bin/env node
// Lightweight secret scanner for the repository and the generated dist/ tree.
// It is intentionally conservative: high-confidence token formats and literal
// credentials only, so it can block CI without flagging normal code.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['node_modules', '.git', '.github']);
const SKIP_EXT = new Set(['.woff2', '.png', '.webp', '.gif', '.jpg', '.jpeg', '.ico', '.pdf', '.zip', '.gz', '.mp4']);
const MAX_BYTES = 2 * 1024 * 1024;

const patterns = [
  { name: 'GitHub token', re: /\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|gho_[A-Za-z0-9]{30,})\b/ },
  { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'OpenAI-style key', re: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: 'Slack token', re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: 'private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { name: 'literal API password', re: /:global\s+ebApiPass\s+"[^"\s][^"]*"/ },
  { name: 'hard-coded admin password', re: /\/user\s+set\s+(?:\[find[^\]]*\]|\*[0-9A-F]+)\s+password="[^"$]+"/i },
  { name: 'basic auth URL', re: /https?:\/\/[^\s/:@]+:[^\s/@]+@/ },
];

const findings = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.name !== '.github') continue;
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      await walk(path.join(directory, entry.name));
      continue;
    }
    if (!entry.isFile()) continue;
    if (SKIP_EXT.has(path.extname(entry.name).toLowerCase())) continue;
    const file = path.join(directory, entry.name);
    const bytes = await readFile(file);
    if (bytes.length > MAX_BYTES || bytes.includes(0)) continue;
    const text = bytes.toString('utf8');
    const relative = path.relative(ROOT, file).split(path.sep).join('/');
    // Test fixtures intentionally contain token-shaped negative examples.
    if (relative.startsWith('tests/')) continue;
    const lines = text.split('\n');
    for (const { name, re } of patterns) {
      lines.forEach((line, index) => {
        if (re.test(line)) findings.push({ file: relative, line: index + 1, name, sample: line.trim().slice(0, 100) });
      });
    }
  }
}

await walk(ROOT);

if (findings.length) {
  console.error(`✗ secret scan found ${findings.length} suspicious value(s):`);
  for (const finding of findings) console.error(`  ${finding.file}:${finding.line} [${finding.name}] ${finding.sample}`);
  process.exit(1);
}
console.log('✓ secret scan found no committed credentials or token-shaped secrets');
