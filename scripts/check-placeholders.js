import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const loadModule = async (relPath) => {
  const fullPath = path.join(rootDir, relPath);
  return import(pathToFileURL(fullPath).href);
};

const collectTodoMatches = (value, fieldPath, errors) => {
  if (typeof value === 'string') {
    if (/\bTODO\b/i.test(value) || /todo\(|todo:/i.test(value)) {
      errors.push(`${fieldPath} contains "TODO": ${JSON.stringify(value)}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectTodoMatches(item, `${fieldPath}[${idx}]`, errors));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, val] of Object.entries(value)) {
      collectTodoMatches(val, `${fieldPath}.${key}`, errors);
    }
  }
};

const isNonEmptyString = (val) => typeof val === 'string' && val.trim().length > 0;

async function main() {
  const errors = [];

  const { HACKATHONS = [] } = await loadModule('src/data/hackathons.js');
  const { NOW_ITEMS = [] } = await loadModule('src/data/now.js');
  const { PROFILE = {} } = await loadModule('src/data/profile.js');
  const { PROJECT_OVERRIDES = {} } = await loadModule('src/data/projectOverrides.js');
  const { PROJECTS_CONFIG = {} } = await loadModule('src/data/projectsConfig.js');

  const snapshotPath = path.join(rootDir, 'src/data/generated/repos.json');
  const snapshot = fs.existsSync(snapshotPath)
    ? JSON.parse(fs.readFileSync(snapshotPath, 'utf8'))
    : { repos: [], hiddenLowQuality: [], excludedStructural: [] };

  const publishedProjects = Array.isArray(snapshot.repos) ? snapshot.repos : [];
  const hiddenProjectsCount =
    (snapshot.hiddenLowQuality?.length || 0) + (snapshot.excludedStructural?.length || 0);

  const publishedHackathons = HACKATHONS.filter((h) => h.draft !== true);
  const draftHackathons = HACKATHONS.filter((h) => h.draft === true);

  const publishedNow = NOW_ITEMS.filter((n) => n.draft !== true);
  const draftNow = NOW_ITEMS.filter((n) => n.draft === true);

  for (const project of publishedProjects) {
    const label = `repos.json["${project.slug || project.name}"]`;
    if (!isNonEmptyString(project.title)) {
      errors.push(`${label} has an empty "title".`);
    }
    if (!isNonEmptyString(project.description)) {
      errors.push(`${label} has an empty "description".`);
    }
    collectTodoMatches(project, label, errors);
  }

  for (const [key, override] of Object.entries(PROJECT_OVERRIDES)) {
    collectTodoMatches(override, `PROJECT_OVERRIDES["${key}"]`, errors);
  }

  for (const h of publishedHackathons) {
    const label = `HACKATHONS["${h.id || h.title || 'unknown'}"]`;
    if (!isNonEmptyString(h.title)) {
      errors.push(`${label} is non-draft but has an empty "title".`);
    }
    if (!isNonEmptyString(h.project) && !isNonEmptyString(h.description)) {
      errors.push(`${label} is non-draft but has an empty "project"/"description".`);
    }
    collectTodoMatches(h, label, errors);
  }

  for (const item of publishedNow) {
    const label = `NOW_ITEMS["${item.label || item.title || 'unknown'}"]`;
    if (!isNonEmptyString(item.title)) {
      errors.push(`${label} is non-draft but has an empty "title".`);
    }
    if (!isNonEmptyString(item.detail)) {
      errors.push(`${label} is non-draft but has an empty "detail".`);
    }
    collectTodoMatches(item, label, errors);
  }

  for (const [key, val] of Object.entries(PROFILE)) {
    if (key === 'birthdayMMDD' || key === 'heroAltPortrait') continue;
    collectTodoMatches(val, `PROFILE.${key}`, errors);
  }

  // Ensure hiddenRepos do not appear in sitemap.xml
  const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const sitemapText = fs.readFileSync(sitemapPath, 'utf8');
    for (const hidden of PROJECTS_CONFIG.hiddenRepos || []) {
      if (sitemapText.includes(`/projects/${hidden.toLowerCase()}`)) {
        errors.push(`public/sitemap.xml contains hidden repo "/projects/${hidden.toLowerCase()}".`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('\n[prebuild placeholder guard] Build failed! Found placeholder/incomplete data:\n');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `${publishedProjects.length} projects published, ${hiddenProjectsCount} hidden; ${publishedHackathons.length} hackathons published, ${draftHackathons.length} drafts hidden (now strip: ${publishedNow.length} published, ${draftNow.length} drafts)`
  );
}

main().catch((err) => {
  console.error('[prebuild placeholder guard] Unexpected error:', err);
  process.exit(1);
});
