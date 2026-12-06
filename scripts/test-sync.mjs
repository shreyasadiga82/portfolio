import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PROJECTS_CONFIG } from '../src/data/projectsConfig.js';
import { PROJECT_OVERRIDES } from '../src/data/projectOverrides.js';
import { normalizeRepo, isEligible, rankRepos } from '../src/lib/repos.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const snapshotPath = path.join(rootDir, 'src/data/generated/repos.json');
const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:4173';

// 1. Unit-level test of ranking, eligibility, hiddenRepos, and new repo insertion
console.log('=== 1. Unit Sync & Ranking Simulation ===');
const mockApiRepo = {
  id: 999999001,
  name: 'VisionGuard',
  owner: { login: 'shreyasadiga82' },
  html_url: 'https://github.com/shreyasadiga82/VisionGuard',
  homepage: 'https://visionguard.example.com',
  description: 'Real-time safety helmet detection pipeline using OpenCV and FastAPI.',
  topics: ['ai', 'computer-vision', 'fastapi'],
  language: 'Python',
  stargazers_count: 4,
  forks_count: 1,
  pushed_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
  size: 240,
  private: false,
  fork: false,
  archived: false,
  default_branch: 'main',
};

const mockReadme = `# VisionGuard\n\nReal-time computer vision helmet detection and telemetry service.\n\n${'Detailed architecture documentation. '.repeat(50)}`;
const mockNormalized = normalizeRepo(mockApiRepo, {
  owner: 'shreyasadiga82',
  readmeRaw: mockReadme,
});

assert.equal(isEligible(mockNormalized, PROJECTS_CONFIG), true, 'New mock repo must be eligible');
assert.equal(mockNormalized.category, 'AI-ML', 'Topic "ai" / "computer-vision" must infer AI-ML');

// Verify hiddenRepos excludes campus-marketplace even if returned by API
const mockDemoHidden = normalizeRepo({
  ...mockApiRepo,
  id: 999999002,
  name: 'campus-marketplace',
  description: 'Demo marketplace repo',
});
assert.equal(
  isEligible(mockDemoHidden, PROJECTS_CONFIG),
  false,
  'campus-marketplace must be excluded by hiddenRepos'
);

// Verify tiny empty repo is hidden by minScoreThreshold
const mockEmptyTiny = normalizeRepo({
  id: 999999003,
  name: 'scratch-test',
  owner: { login: 'shreyasadiga82' },
  description: '',
  topics: [],
  size: 2,
  private: false,
  fork: false,
  archived: false,
  pushed_at: '2024-01-01T00:00:00Z',
});

const combined = [...snapshot.repos, mockNormalized, mockEmptyTiny];
const { ranked, hiddenLowQuality } = rankRepos(combined, PROJECTS_CONFIG);

const vgIndex = ranked.findIndex((r) => r.name === 'VisionGuard');
assert.ok(vgIndex > 0, `VisionGuard should rank after rank=1 ResQtron (got index ${vgIndex})`);
assert.equal(ranked[0].name, 'ResQtron', 'rank=1 override ResQtron must be first');
assert.ok(
  hiddenLowQuality.some((r) => r.name === 'scratch-test'),
  'Empty tiny repo must be filtered into hiddenLowQuality'
);
console.log(
  `PASS | Unit simulation: VisionGuard ranked #${vgIndex + 1} (score=${ranked[vgIndex].score}, cat=${mockNormalized.category}), scratch-test hidden (score=${hiddenLowQuality.find((r) => r.name === 'scratch-test').score})`
);

// 2. Live Browser Simulation via headless Chrome CDP network interception (no rebuild needed)
console.log('=== 2. Browser Live-Refresh Simulation (No Rebuild) ===');
if (!fs.existsSync(CHROME_PATH)) {
  console.log('SKIP | Chrome executable not found for live browser mock test.');
  process.exit(0);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sync-test-chrome-'));
const PORT = 9337;

const chrome = spawn(
  CHROME_PATH,
  [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1280,800',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

async function waitForDevTools() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page');
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await sleep(250);
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

const snapshotAsApiRepos = snapshot.repos.map((r, i) => ({
  id: 1000 + i,
  name: r.name,
  owner: { login: 'shreyasadiga82' },
  html_url: r.url,
  homepage: r.homepage || '',
  description: r.repoDescription || r.description,
  topics: r.topics || [],
  language: r.language || null,
  stargazers_count: r.stars || 0,
  forks_count: r.forks || 0,
  pushed_at: r.pushedAt,
  created_at: r.createdAt,
  size: r.size || 100,
  private: false,
  fork: false,
  archived: false,
  default_branch: 'main',
}));

const mockedApiPayload = [...snapshotAsApiRepos, mockApiRepo];

let ws;
try {
  const wsUrl = await waitForDevTools();
  ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve);
    ws.addEventListener('error', reject);
  });

  let seq = 0;
  const pending = new Map();
  const send = (method, params = {}) => {
    const id = ++seq;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  };

  ws.addEventListener('message', async (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method === 'Fetch.requestPaused') {
      const { requestId, request } = msg.params;
      if (request.url.includes('api.github.com/users/shreyasadiga82/repos')) {
        await send('Fetch.fulfillRequest', {
          requestId,
          responseCode: 200,
          responseHeaders: [
            { name: 'Content-Type', value: 'application/json' },
            { name: 'Access-Control-Allow-Origin', value: '*' },
          ],
          body: Buffer.from(JSON.stringify(mockedApiPayload)).toString('base64'),
        });
      } else if (request.url.includes('raw.githubusercontent.com/shreyasadiga82/VisionGuard/')) {
        await send('Fetch.fulfillRequest', {
          requestId,
          responseCode: 200,
          responseHeaders: [
            { name: 'Content-Type', value: 'text/plain; charset=utf-8' },
            { name: 'Access-Control-Allow-Origin', value: '*' },
          ],
          body: Buffer.from(mockReadme).toString('base64'),
        });
      } else {
        await send('Fetch.continueRequest', { requestId });
      }
    }
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Fetch.enable', {
    patterns: [
      { urlPattern: 'https://api.github.com/users/shreyasadiga82/repos*' },
      { urlPattern: 'https://raw.githubusercontent.com/shreyasadiga82/VisionGuard/*' },
    ],
  });

  await send('Page.navigate', { url: BASE_URL });
  await sleep(1600);

  const evalJs = async (expression) => {
    const res = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
    return res.result?.value;
  };

  const gridCheck = await evalJs(`(() => {
    const titles = Array.from(document.querySelectorAll('#projects .project-title')).map(el => el.textContent.trim());
    const card = Array.from(document.querySelectorAll('#projects .project-card')).find(el => el.textContent.includes('Vision Guard'));
    return { titles, hasVisionGuard: Boolean(card), desc: card?.querySelector('.project-desc')?.textContent.trim() || '' };
  })()`);

  assert.equal(gridCheck.hasVisionGuard, true, 'Mocked VisionGuard repo must appear in live #projects grid without rebuild');
  assert.ok(gridCheck.desc.includes('helmet detection'), 'Mocked VisionGuard description must render');
  console.log(`PASS | Live grid updated without rebuild: found "Vision Guard" at position #${gridCheck.titles.indexOf('Vision Guard') + 1} of ${gridCheck.titles.length}`);

  // Navigate to /projects/visionguard via Case Study link
  const detailCheck = await evalJs(`(async () => {
    const card = Array.from(document.querySelectorAll('#projects .project-card')).find(el => el.textContent.includes('Vision Guard'));
    card.querySelector('a[href*="/projects/"]')?.click();
    await new Promise(r => setTimeout(r, 700));
    return {
      path: window.location.pathname,
      h1: document.querySelector('h1')?.textContent.trim() || '',
      body: document.body.innerText,
    };
  })()`);

  assert.equal(detailCheck.path, '/projects/visionguard');
  assert.equal(detailCheck.h1, 'Vision Guard');
  assert.ok(detailCheck.body.includes('helmet detection'), 'Detail page shows mocked repo description');
  console.log('PASS | Live detail route /projects/visionguard rendered mocked repo without rebuild');
} finally {
  if (ws) ws.close();
  chrome.kill();
  await sleep(300);
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {
    // ignore
  }
}

void PROJECT_OVERRIDES;
