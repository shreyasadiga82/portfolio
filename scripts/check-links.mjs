import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function walkFiles(dir, exts = new Set(['.js', '.jsx', '.html', '.json'])) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'portfolio-link-checker' },
    });
    if (res.status === 405 || res.status === 403 || res.status === 400) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'portfolio-link-checker' },
      });
    }
    return { url, status: res.status, ok: res.ok };
  } catch (err) {
    return { url, status: 0, ok: false, error: err.message };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const files = [
    path.join(rootDir, 'index.html'),
    ...walkFiles(path.join(rootDir, 'src')),
  ];

  const externalUrls = new Set();
  const mailtos = new Set();
  const anchors = new Set();
  const sectionIds = new Set(['main-content']);

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');

    for (const m of content.matchAll(/https?:\/\/[^\s"'`)<>\\]+/g)) {
      const url = m[0].replace(/[.,;]+$/, '');
      if (url.includes('${') || url.includes('w3.org') || url.includes('schema.org')) continue;
      if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) continue;
      if (url.includes('api.github.com/users/${') || url.includes('raw.githubusercontent.com/${')) continue;
      externalUrls.add(url);
    }

    for (const m of content.matchAll(/mailto:([^\s"'`<>]+)/g)) {
      if (m[1].includes('${')) continue;
      mailtos.add(m[1]);
    }

    for (const m of content.matchAll(/(?:href|to)=['"](#[a-zA-Z0-9_-]+)['"]/g)) {
      anchors.add(m[1].slice(1));
    }

    for (const m of content.matchAll(/id=['"]([a-zA-Z0-9_-]+)['"]/g)) {
      sectionIds.add(m[1]);
    }
  }

  console.log(`[check-links] Checking ${externalUrls.size} external URLs, ${mailtos.size} mailto links, ${anchors.size} hash anchors...`);

  const results = await Promise.all(Array.from(externalUrls).map(checkUrl));
  let warnings = 0;

  for (const r of results) {
    if (r.ok) {
      console.log(`  OK   [${r.status}] ${r.url}`);
    } else {
      warnings += 1;
      console.warn(`  WARN [${r.status || 'ERR'}] ${r.url}${r.error ? ` (${r.error})` : ''}`);
    }
  }

  for (const email of mailtos) {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    console.log(`  ${valid ? 'OK  ' : 'WARN'} [mailto] ${email}`);
    if (!valid) warnings += 1;
  }

  for (const id of anchors) {
    const exists = sectionIds.has(id);
    console.log(`  ${exists ? 'OK  ' : 'WARN'} [anchor] #${id}`);
    if (!exists) warnings += 1;
  }

  console.log(`[check-links] Completed with ${warnings} warning(s).`);
}

main().catch((err) => {
  console.warn('[check-links] Non-fatal error:', err.message);
});
