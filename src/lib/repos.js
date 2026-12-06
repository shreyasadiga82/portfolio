// Plain ES module (no React) — shared between Node build scripts and the browser.

export const SCORING_WEIGHTS = {
  HAS_HOMEPAGE: 25,
  README_LONG: 20, // >= 1500 chars
  README_MEDIUM: 10, // >= 500 chars
  HAS_DESCRIPTION: 15,
  MANY_TOPICS: 10, // >= 3 topics
  MAX_STAR_POINTS: 15,
  POINTS_PER_STAR: 3,
  PUSHED_30_DAYS: 10,
  PUSHED_90_DAYS: 6,
  PUSHED_365_DAYS: 3,
  HAS_IMAGE: 10,
  SUBSTANTIAL_SIZE: 10, // >= 50 KB
  PENALTY_NO_DESC_OR_README: -30,
  PENALTY_TINY_REPO: -15, // < 10 KB
};

const BADGE_URL_PATTERN =
  /(shields\.io|badgen\.net|badge|travis-ci|codecov\.io|coveralls\.io|david-dm\.org|circleci\.com|github\.com\/[^/]+\/[^/]+\/workflows\/|(?:^|\/)(?:vite|react)\.svg(?:$|\?))/i;

const AI_TOPICS = new Set([
  'ai',
  'ml',
  'llm',
  'llms',
  'machine-learning',
  'deep-learning',
  'computer-vision',
  'ollama',
  'chromadb',
  'opencv',
  'nlp',
  'rag',
]);

const FULLSTACK_TOPICS = new Set([
  'react',
  'nextjs',
  'next-js',
  'web',
  'webapp',
  'fullstack',
  'full-stack',
  'fastapi',
  'express',
  'nodejs',
  'typescript',
  'javascript',
  'tailwind',
]);

const HARDWARE_TOPICS = new Set([
  'arduino',
  'iot',
  'esp32',
  'raspberry-pi',
  'embedded',
  'hardware',
  'robotics',
]);

export function formatRepoTitle(name = '') {
  return String(name)
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function stripMarkdownToExcerpt(markdown = '', maxLength = 400) {
  if (!markdown || typeof markdown !== 'string') return '';

  let text = markdown;
  // Remove fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, ' ');
  text = text.replace(/~~~[\s\S]*?~~~/g, ' ');
  // Remove linked badges [![alt](img)](link) across lines
  text = text.replace(/\[!\[[\s\S]*?\]\([^)]*\)\]\([^)]*\)/g, ' ');
  // Remove markdown images ![alt](url)
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  // Remove HTML tags & comments
  text = text.replace(/<!--[\s\S]*?-->/g, ' ');
  text = text.replace(/<[^>]+>/g, ' ');
  // Replace markdown links [text](url) -> text
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Remove bare URLs or leftover badge query fragments
  text = text.replace(/https?:\/\/\S+/g, ' ');
  text = text.replace(/^\S*\?(?:style|logo|color)=\S*$/gm, ' ');

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => {
      if (!line) return true;
      if (/^#{1,6}\s+/.test(line)) return false; // headings
      if (/^[-*_]{3,}$/.test(line)) return false; // horizontal rules
      if (/^\|.*\|$/.test(line)) return false; // markdown table rows
      if (/^>\s*/.test(line)) return false; // blockquotes
      if (/^[)\]}.,;:-]+/.test(line) && line.length < 80 && /\.(svg|png|jpg)/i.test(line)) return false;
      return true;
    });

  // Group into paragraphs
  const paragraphs = lines
    .join('\n')
    .split(/\n{2,}/)
    .map((p) => p.replace(/[*_`~]/g, '').replace(/\s+/g, ' ').trim())
    .filter((p) => p.length >= 30 && /[a-zA-Z]{3,}\s+[a-zA-Z]{2,}/.test(p) && !/\.(svg|png)\?/i.test(p));

  if (paragraphs.length === 0) return '';

  let excerpt = paragraphs[0];
  if (excerpt.length < 180 && paragraphs[1]) {
    const combined = `${excerpt} ${paragraphs[1]}`;
    excerpt = combined.length <= maxLength ? combined : excerpt;
  }

  if (excerpt.length > maxLength) {
    excerpt = `${excerpt.slice(0, maxLength - 1).trimEnd()}…`;
  }
  return excerpt;
}

export function resolveReadmeImageUrl(rawUrl, owner, repoName, branch = 'HEAD') {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim().replace(/^<|>$/g, '');
  if (!trimmed || trimmed.startsWith('data:') || BADGE_URL_PATTERN.test(trimmed)) {
    return '';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const cleanPath = trimmed.replace(/^\.?\//, '');
  return `https://raw.githubusercontent.com/${owner}/${repoName}/${branch}/${cleanPath}`;
}

export function extractFirstImageFromReadme(markdown = '', owner, repoName, branch = 'HEAD') {
  if (!markdown || typeof markdown !== 'string') return '';

  const candidates = [];
  // Markdown images: ![alt](url)
  for (const match of markdown.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    candidates.push(match[1]);
  }
  // HTML <img src="...">
  for (const match of markdown.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
    candidates.push(match[1]);
  }

  for (const candidate of candidates) {
    const resolved = resolveReadmeImageUrl(candidate, owner, repoName, branch);
    if (resolved) return resolved;
  }
  return '';
}

export function inferCategory(repo, override = null) {
  if (override?.category) return override.category;

  const topics = Array.isArray(repo.topics)
    ? repo.topics.map((t) => String(t).toLowerCase())
    : [];
  const lang = (repo.language || '').toLowerCase();
  const desc = (repo.description || '').toLowerCase();

  if (topics.some((t) => AI_TOPICS.has(t))) return 'AI-ML';
  if (topics.some((t) => HARDWARE_TOPICS.has(t))) return 'Hardware';
  if (topics.some((t) => FULLSTACK_TOPICS.has(t)) || (repo.homepage && (lang === 'javascript' || lang === 'typescript'))) {
    return 'Full-stack';
  }

  // Fallback heuristics from description + language when GitHub topics are empty
  if (/\b(ai|ml|llm|biometric|face recognition|neural|computer vision|ollama)\b/i.test(desc)) {
    return 'AI-ML';
  }
  if (/\b(arduino|esp32|raspberry pi|iot|embedded)\b/i.test(desc)) {
    return 'Hardware';
  }
  if (repo.homepage && (lang === 'typescript' || lang === 'javascript')) {
    return 'Full-stack';
  }
  return 'Tools';
}

export function normalizeRepo(apiRepo, extras = {}, override = null) {
  const owner = apiRepo.owner?.login || extras.owner || '';
  const name = apiRepo.name || '';
  const slug = extras.slug || name.toLowerCase();
  const defaultBranch = apiRepo.default_branch || 'HEAD';

  const rawDescription =
    apiRepo.description && apiRepo.description.trim() !== '..'
      ? apiRepo.description.trim().replace(/^#+\s+/, '')
      : '';
  const readmeRaw = extras.readmeRaw || '';
  const readmeExcerpt =
    extras.readmeExcerpt !== undefined
      ? extras.readmeExcerpt
      : stripMarkdownToExcerpt(readmeRaw);
  const readmeLength =
    typeof extras.readmeLength === 'number' ? extras.readmeLength : readmeRaw.length;
  const image =
    override?.screenshot ||
    extras.image ||
    extractFirstImageFromReadme(readmeRaw, owner, name, defaultBranch);

  const topics = Array.isArray(apiRepo.topics) ? apiRepo.topics : [];
  const languages = extras.languages || (apiRepo.language ? { [apiRepo.language]: 1 } : {});
  const homepage = override?.demo || (apiRepo.homepage ? apiRepo.homepage.trim() : '');

  const normalized = {
    slug,
    name,
    title: override?.title || formatRepoTitle(name),
    tagline: override?.tagline || '',
    description: rawDescription || override?.description || readmeExcerpt || '',
    repoDescription: rawDescription,
    url: apiRepo.html_url || '',
    homepage,
    topics,
    language: apiRepo.language || '',
    languages,
    stars: Number(apiRepo.stargazers_count) || 0,
    forks: Number(apiRepo.forks_count) || 0,
    pushedAt: apiRepo.pushed_at || '',
    createdAt: apiRepo.created_at || '',
    size: Number(apiRepo.size) || 0,
    private: Boolean(apiRepo.private),
    fork: Boolean(apiRepo.fork),
    archived: Boolean(apiRepo.archived),
    pinned: Boolean(extras.pinned),
    readmeExcerpt,
    readmeLength,
    image,
    role: override?.role || '',
    details: override?.details || null,
    rank: typeof override?.rank === 'number' ? override.rank : null,
    category: inferCategory(
      { topics, language: apiRepo.language, description: rawDescription || override?.description || '', homepage },
      override
    ),
  };

  return normalized;
}

export function isEligible(repo, config = {}) {
  const {
    githubUser = 'shreyasadiga82',
    hiddenRepos = [],
    includeForks = false,
    includeArchived = false,
    excludeProfileRepo = true,
    excludeTopic = 'no-portfolio',
  } = config;

  if (!repo || !repo.name) return false;
  if (repo.private) return false;
  if (!includeForks && repo.fork) return false;
  if (!includeArchived && repo.archived) return false;
  if (excludeProfileRepo && repo.name.toLowerCase() === githubUser.toLowerCase()) {
    return false;
  }

  const hiddenSet = new Set(hiddenRepos.map((n) => n.toLowerCase()));
  if (hiddenSet.has(repo.name.toLowerCase())) return false;

  const topics = Array.isArray(repo.topics)
    ? repo.topics.map((t) => t.toLowerCase())
    : [];
  if (excludeTopic && topics.includes(excludeTopic.toLowerCase())) return false;

  return true;
}

export function scoreRepo(repo, config = {}, referenceNow = Date.now()) {
  let score = 0;

  if (repo.homepage) score += SCORING_WEIGHTS.HAS_HOMEPAGE;
  if ((repo.readmeLength || 0) >= 1500) score += SCORING_WEIGHTS.README_LONG;
  else if ((repo.readmeLength || 0) >= 500) score += SCORING_WEIGHTS.README_MEDIUM;

  const hasDesc = Boolean(repo.repoDescription || repo.description);
  if (hasDesc) score += SCORING_WEIGHTS.HAS_DESCRIPTION;

  const topics = Array.isArray(repo.topics) ? repo.topics : [];
  if (topics.length >= 3) score += SCORING_WEIGHTS.MANY_TOPICS;

  score += Math.min(
    SCORING_WEIGHTS.MAX_STAR_POINTS,
    (repo.stars || 0) * SCORING_WEIGHTS.POINTS_PER_STAR
  );

  if (repo.pushedAt) {
    const daysSincePush = (referenceNow - Date.parse(repo.pushedAt)) / (1000 * 60 * 60 * 24);
    if (daysSincePush <= 30) score += SCORING_WEIGHTS.PUSHED_30_DAYS;
    else if (daysSincePush <= 90) score += SCORING_WEIGHTS.PUSHED_90_DAYS;
    else if (daysSincePush <= 365) score += SCORING_WEIGHTS.PUSHED_365_DAYS;
  }

  if (repo.image) score += SCORING_WEIGHTS.HAS_IMAGE;
  if ((repo.size || 0) >= 50) score += SCORING_WEIGHTS.SUBSTANTIAL_SIZE;

  const hasAnyReadme = (repo.readmeLength || 0) > 0;
  if (!repo.repoDescription && !hasAnyReadme && !repo.details) {
    score += SCORING_WEIGHTS.PENALTY_NO_DESC_OR_README;
  }
  if ((repo.size || 0) < 10) {
    score += SCORING_WEIGHTS.PENALTY_TINY_REPO;
  }

  const featuredTopic = (config.featuredTopic || 'portfolio-featured').toLowerCase();
  const isFeaturedTopic = topics.some((t) => t.toLowerCase() === featuredTopic);

  return {
    score,
    isFeatured: Boolean(repo.pinned || isFeaturedTopic),
  };
}

export function rankRepos(repos, config = {}, referenceNow = Date.now()) {
  const minThreshold = typeof config.minScoreThreshold === 'number' ? config.minScoreThreshold : 0;

  const scored = repos
    .filter((r) => isEligible(r, config))
    .map((repo) => {
      const { score, isFeatured } = scoreRepo(repo, config, referenceNow);
      return {
        ...repo,
        score,
        isFeatured,
      };
    });

  const hiddenLowQuality = scored.filter((r) => r.rank === null && r.score < minThreshold);
  const kept = scored.filter((r) => r.rank !== null || r.score >= minThreshold);

  kept.sort((a, b) => {
    const aHasRank = typeof a.rank === 'number';
    const bHasRank = typeof b.rank === 'number';
    if (aHasRank && bHasRank) return a.rank - b.rank;
    if (aHasRank) return -1;
    if (bHasRank) return 1;

    if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
    if (b.score !== a.score) return b.score - a.score;

    return Date.parse(b.pushedAt || 0) - Date.parse(a.pushedAt || 0);
  });

  return {
    ranked: kept,
    hiddenLowQuality,
  };
}

export function formatRelativeTime(isoDate) {
  if (!isoDate) return '';
  const diffMs = Date.now() - Date.parse(isoDate);
  if (Number.isNaN(diffMs)) return '';
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return 'today';
  if (days === 1) return '1d ago';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(months / 12);
  return `${years}y ago`;
}
