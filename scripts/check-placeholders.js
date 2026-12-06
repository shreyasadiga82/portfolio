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
    if (/todo/i.test(value)) {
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

  const { PROJECTS = [], EARLY_PROJECTS = [] } = await loadModule('src/data/projects.js');
  const { HACKATHONS = [] } = await loadModule('src/data/hackathons.js');
  const { NOW_ITEMS = [] } = await loadModule('src/data/now.js');
  const { PROFILE = {} } = await loadModule('src/data/profile.js');

  const publishedProjects = PROJECTS.filter((p) => p.draft !== true);
  const draftProjects = PROJECTS.filter((p) => p.draft === true);

  const publishedEarly = EARLY_PROJECTS.filter((p) => p.draft !== true);
  const draftEarly = EARLY_PROJECTS.filter((p) => p.draft === true);

  const publishedHackathons = HACKATHONS.filter((h) => h.draft !== true);
  const draftHackathons = HACKATHONS.filter((h) => h.draft === true);

  const publishedNow = NOW_ITEMS.filter((n) => n.draft !== true);
  const draftNow = NOW_ITEMS.filter((n) => n.draft === true);

  // Validate published PROJECTS
  for (const project of publishedProjects) {
    const label = `PROJECTS["${project.slug || project.title || 'unknown'}"]`;
    if (!isNonEmptyString(project.title)) {
      errors.push(`${label} is non-draft but has an empty "title".`);
    }
    if (!isNonEmptyString(project.description)) {
      errors.push(`${label} is non-draft but has an empty "description".`);
    }
    if (!isNonEmptyString(project.slug)) {
      errors.push(`${label} is non-draft but has an empty "slug".`);
    }
    const detailsEntries =
      project.details && typeof project.details === 'object'
        ? Object.values(project.details).filter(isNonEmptyString)
        : [];
    if (detailsEntries.length === 0) {
      errors.push(`${label} is non-draft but has an empty "details" object.`);
    }
    collectTodoMatches(project, label, errors);
  }

  // Validate published EARLY_PROJECTS
  for (const ep of publishedEarly) {
    const label = `EARLY_PROJECTS["${ep.slug || ep.title || 'unknown'}"]`;
    if (!isNonEmptyString(ep.title)) {
      errors.push(`${label} is non-draft but has an empty "title".`);
    }
    if (!isNonEmptyString(ep.tagline)) {
      errors.push(`${label} is non-draft but has an empty "tagline".`);
    }
    collectTodoMatches(ep, label, errors);
  }

  // Validate published HACKATHONS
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

  // Validate published NOW_ITEMS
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

  // Validate PROFILE rendered strings (birthdayMMDD & heroAltPortrait are excluded by design)
  for (const [key, val] of Object.entries(PROFILE)) {
    if (key === 'birthdayMMDD' || key === 'heroAltPortrait') continue;
    collectTodoMatches(val, `PROFILE.${key}`, errors);
  }

  // Verify sitemap.xml does not expose draft project slugs
  const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const sitemapText = fs.readFileSync(sitemapPath, 'utf8');
    for (const draft of draftProjects) {
      if (draft.slug && sitemapText.includes(`/projects/${draft.slug}`)) {
        errors.push(`public/sitemap.xml includes draft project slug "/projects/${draft.slug}".`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('\n[prebuild placeholder guard] Build failed! Found placeholder/incomplete data in published entries:\n');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    console.error('\nEither fill in the missing fields or mark the entry with `draft: true`.\n');
    process.exit(1);
  }

  console.log(
    `${publishedProjects.length} projects published, ${draftProjects.length} drafts hidden; ${publishedHackathons.length} hackathons published, ${draftHackathons.length} drafts hidden (early projects: ${publishedEarly.length} published / ${draftEarly.length} drafts; now strip: ${publishedNow.length} published / ${draftNow.length} drafts)`
  );
}

main().catch((err) => {
  console.error('[prebuild placeholder guard] Unexpected error:', err);
  process.exit(1);
});
