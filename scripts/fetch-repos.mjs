import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS_CONFIG } from '../src/data/projectsConfig.js';
import { PROJECT_OVERRIDES } from '../src/data/projectOverrides.js';
import {
  normalizeRepo,
  isEligible,
  rankRepos,
  stripMarkdownToExcerpt,
  extractFirstImageFromReadme,
} from '../src/lib/repos.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const snapshotPath = path.join(rootDir, 'src/data/generated/repos.json');
const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
const SITE_URL = 'https://shreyasadiga82.netlify.app';

const token = process.env.GITHUB_TOKEN || '';
const apiHeaders = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'shreyas-portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function fetchJson(url) {
  const res = await fetch(url, { headers: apiHeaders });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function fetchAllRepos(username) {
  const all = [];
  let page = 1;
  while (true) {
    const url = `https://api.github.com/users/${username}/repos?per_page=100&type=owner&sort=pushed&page=${page}`;
    const batch = await fetchJson(url);
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }
  return all;
}

async function fetchPinnedRepoNames(username) {
  if (!token) return new Set();
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        ...apiHeaders,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `query($login: String!) {
          user(login: $login) {
            pinnedItems(first: 6, types: REPOSITORY) {
              nodes { ... on Repository { name } }
            }
          }
        }`,
        variables: { login: username },
      }),
    });
    if (!res.ok) return new Set();
    const data = await res.json();
    const nodes = data?.data?.user?.pinnedItems?.nodes || [];
    return new Set(nodes.map((n) => n.name).filter(Boolean));
  } catch {
    return new Set();
  }
}

async function fetchReadme(owner, repoName, branch = 'HEAD') {
  const candidates = ['README.md', 'readme.md', 'README.rst'];
  for (const filename of candidates) {
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repoName}/${branch}/${filename}`,
        { headers: { 'User-Agent': 'shreyas-portfolio-build' } }
      );
      if (res.ok) {
        return await res.text();
      }
    } catch {
      // try next candidate
    }
  }
  return '';
}

function writeSitemap(rankedRepos) {
  const urls = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    ...rankedRepos.map((repo) => ({
      loc: `${SITE_URL}/projects/${repo.slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(sitemapPath, xml, 'utf8');
}

async function main() {
  const username = PROJECTS_CONFIG.githubUser;
  fs.mkdirSync(path.dirname(snapshotPath), { recursive: true });

  try {
    const [rawRepos, pinnedSet] = await Promise.all([
      fetchAllRepos(username),
      fetchPinnedRepoNames(username),
    ]);

    const eligibleRaw = rawRepos.filter((r) => isEligible(r, PROJECTS_CONFIG));
    const excludedStructural = rawRepos.filter((r) => !isEligible(r, PROJECTS_CONFIG));

    const enriched = await Promise.all(
      eligibleRaw.map(async (apiRepo) => {
        let languages = apiRepo.language ? { [apiRepo.language]: 1 } : {};
        try {
          if (apiRepo.languages_url) {
            languages = await fetchJson(apiRepo.languages_url);
          }
        } catch {
          // keep fallback primary language
        }

        const branch = apiRepo.default_branch || 'HEAD';
        const readmeRaw = await fetchReadme(username, apiRepo.name, branch);
        const readmeExcerpt = stripMarkdownToExcerpt(readmeRaw);
        const image = extractFirstImageFromReadme(readmeRaw, username, apiRepo.name, branch);
        const override = PROJECT_OVERRIDES[apiRepo.name] || null;

        return normalizeRepo(
          apiRepo,
          {
            owner: username,
            languages,
            readmeRaw,
            readmeExcerpt,
            readmeLength: readmeRaw.length,
            image,
            pinned: pinnedSet.has(apiRepo.name),
          },
          override
        );
      })
    );

    const { ranked, hiddenLowQuality } = rankRepos(enriched, PROJECTS_CONFIG);

    const snapshot = {
      generatedAt: new Date().toISOString(),
      githubUser: username,
      totalFetched: rawRepos.length,
      excludedStructural: excludedStructural.map((r) => ({
        name: r.name,
        reason: r.fork
          ? 'fork'
          : r.archived
            ? 'archived'
            : PROJECTS_CONFIG.hiddenRepos.includes(r.name)
              ? 'hiddenRepos'
              : 'profile/topic',
      })),
      hiddenLowQuality: hiddenLowQuality.map((r) => ({
        name: r.name,
        score: r.score,
        size: r.size,
      })),
      repos: ranked,
    };

    fs.writeFileSync(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
    writeSitemap(ranked);

    console.log(
      `[fetch-repos] Fetched ${rawRepos.length} repos -> ${ranked.length} published, ${excludedStructural.length} excluded (structural/hidden), ${hiddenLowQuality.length} hidden (low quality score < ${PROJECTS_CONFIG.minScoreThreshold}).`
    );
    for (const r of ranked) {
      console.log(
        `  - #${ranked.indexOf(r) + 1} ${r.name} ("${r.title}") | score=${r.score}${r.rank !== null ? ` [rank=${r.rank}]` : ''}${r.isFeatured ? ' [PINNED/FEATURED]' : ''} | cat=${r.category}`
      );
    }
    if (hiddenLowQuality.length > 0) {
      console.log(
        `  Hidden (low score): ${hiddenLowQuality.map((r) => `${r.name}(${r.score})`).join(', ')}`
      );
    }
  } catch (err) {
    console.warn('WARNING: USING STALE SNAPSHOT (rate limited), set GITHUB_TOKEN');
    console.warn(`[fetch-repos] Cause: ${err.message}`);
    if (fs.existsSync(snapshotPath)) {
      const existing = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
      const hiddenSet = new Set(
        (PROJECTS_CONFIG.hiddenRepos || []).map((n) => n.toLowerCase())
      );

      const reapplied = (existing.repos || []).map((repo) => {
        const override = PROJECT_OVERRIDES[repo.name] || null;
        return {
          ...repo,
          title: override?.title || repo.title,
          tagline: override?.tagline || repo.tagline || '',
          category: override?.category || repo.category,
          role: override?.role || repo.role || '',
          details: override?.details || repo.details || null,
          rank: typeof override?.rank === 'number' ? override.rank : null,
          description:
            override?.description || repo.repoDescription || repo.description || '',
          homepage: override?.demo || repo.homepage || '',
          image: override?.screenshot || repo.image || '',
        };
      });

      const newlyExcluded = reapplied
        .filter((r) => hiddenSet.has(r.name.toLowerCase()))
        .map((r) => ({ name: r.name, reason: 'hiddenRepos' }));

      const mergedExcluded = [
        ...(existing.excludedStructural || []).filter(
          (e) => !newlyExcluded.some((n) => n.name.toLowerCase() === e.name.toLowerCase())
        ),
        ...newlyExcluded,
      ];

      const { ranked, hiddenLowQuality } = rankRepos(reapplied, PROJECTS_CONFIG);
      const updated = {
        ...existing,
        excludedStructural: mergedExcluded,
        repos: ranked,
        hiddenLowQuality: hiddenLowQuality.map((r) => ({
          name: r.name,
          score: r.score,
          size: r.size,
        })),
      };
      fs.writeFileSync(snapshotPath, `${JSON.stringify(updated, null, 2)}\n`, 'utf8');
      writeSitemap(ranked);
      console.warn(
        `[fetch-repos] Using committed snapshot (${ranked.length} published, ${mergedExcluded.length} excluded, ${hiddenLowQuality.length} hidden low-score, timestamp ${existing.generatedAt || 'unknown'}).`
      );
      for (const r of ranked) {
        console.log(
          `  - #${ranked.indexOf(r) + 1} ${r.name} ("${r.title}") | score=${r.score}${r.rank !== null ? ` [rank=${r.rank}]` : ''}${r.isFeatured ? ' [PINNED/FEATURED]' : ''} | cat=${r.category}`
        );
      }
      if (hiddenLowQuality.length > 0) {
        console.log(
          `  Hidden (low score < ${PROJECTS_CONFIG.minScoreThreshold}): ${hiddenLowQuality.map((r) => `${r.name}(${r.score})`).join(', ')}`
        );
      }
      return;
    }
    throw err;
  }
}

main();
