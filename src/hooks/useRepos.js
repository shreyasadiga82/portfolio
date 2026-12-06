import { useState, useEffect } from 'react';
import snapshot from '../data/generated/repos.json';
import { PROJECTS_CONFIG } from '../data/projectsConfig';
import { PROJECT_OVERRIDES } from '../data/projectOverrides';
import {
  normalizeRepo,
  isEligible,
  rankRepos,
  stripMarkdownToExcerpt,
  extractFirstImageFromReadme,
} from '../lib/repos';

const CACHE_KEY = `gh_repos_live_${PROJECTS_CONFIG.githubUser}_v1`;
const CACHE_TTL_MS = 10 * 60 * 1000;

async function fetchRawReadme(owner, repoName, branch = 'HEAD') {
  for (const filename of ['README.md', 'readme.md', 'README.rst']) {
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repoName}/${branch}/${filename}`
      );
      if (res.ok) return await res.text();
    } catch {
      // silent fallback
    }
  }
  return '';
}

export async function fetchSingleRepoBySlug(slug) {
  const user = PROJECTS_CONFIG.githubUser;
  const fromSnapshot = (snapshot.repos || []).find(
    (r) => r.slug.toLowerCase() === slug.toLowerCase()
  );
  if (fromSnapshot) {
    const readmeRaw = await fetchRawReadme(user, fromSnapshot.name);
    return { repo: fromSnapshot, readmeRaw };
  }

  try {
    const listRes = await fetch(
      `https://api.github.com/users/${user}/repos?per_page=100&type=owner&sort=pushed`
    );
    let apiRepo = null;
    if (listRes.ok) {
      const list = await listRes.json();
      if (Array.isArray(list)) {
        apiRepo = list.find((r) => r.name.toLowerCase() === slug.toLowerCase()) || null;
      }
    }
    if (!apiRepo) {
      const singleRes = await fetch(`https://api.github.com/repos/${user}/${slug}`);
      if (!singleRes.ok) return null;
      apiRepo = await singleRes.json();
    }

    if (!isEligible(apiRepo, PROJECTS_CONFIG)) return null;

    const branch = apiRepo.default_branch || 'HEAD';
    const readmeRaw = await fetchRawReadme(user, apiRepo.name, branch);
    const override = PROJECT_OVERRIDES[apiRepo.name] || null;
    const normalized = normalizeRepo(
      apiRepo,
      {
        owner: user,
        readmeRaw,
        readmeExcerpt: stripMarkdownToExcerpt(readmeRaw),
        readmeLength: readmeRaw.length,
        image: extractFirstImageFromReadme(readmeRaw, user, apiRepo.name, branch),
      },
      override
    );
    const { ranked } = rankRepos([normalized], PROJECTS_CONFIG);
    if (ranked.length === 0) return null;
    return { repo: ranked[0], readmeRaw };
  } catch {
    return null;
  }
}

export function useRepos({ liveRefresh = true } = {}) {
  const [repos, setRepos] = useState(() => snapshot.repos || []);
  const [refreshingSlugs, setRefreshingSlugs] = useState(() => new Set());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (!liveRefresh || typeof window === 'undefined') return undefined;

    let cancelled = false;
    const snapshotMap = new Map((snapshot.repos || []).map((r) => [r.name, r]));

    const applyLiveRepos = async (apiRepos) => {
      const eligible = apiRepos.filter((r) => isEligible(r, PROJECTS_CONFIG));
      const newSlugs = new Set();

      const merged = await Promise.all(
        eligible.map(async (apiRepo) => {
          const existing = snapshotMap.get(apiRepo.name);
          const override = PROJECT_OVERRIDES[apiRepo.name] || null;

          if (existing) {
            return normalizeRepo(
              apiRepo,
              {
                owner: PROJECTS_CONFIG.githubUser,
                languages: existing.languages,
                readmeExcerpt: existing.readmeExcerpt,
                readmeLength: existing.readmeLength,
                image: existing.image,
                pinned: existing.pinned,
              },
              override
            );
          }

          newSlugs.add(apiRepo.name.toLowerCase());
          const branch = apiRepo.default_branch || 'HEAD';
          const readmeRaw = await fetchRawReadme(
            PROJECTS_CONFIG.githubUser,
            apiRepo.name,
            branch
          );
          return normalizeRepo(
            apiRepo,
            {
              owner: PROJECTS_CONFIG.githubUser,
              readmeRaw,
              readmeExcerpt: stripMarkdownToExcerpt(readmeRaw),
              readmeLength: readmeRaw.length,
              image: extractFirstImageFromReadme(
                readmeRaw,
                PROJECTS_CONFIG.githubUser,
                apiRepo.name,
                branch
              ),
            },
            override
          );
        })
      );

      const { ranked } = rankRepos(merged, PROJECTS_CONFIG);
      if (!cancelled) {
        setRefreshingSlugs(newSlugs);
        setRepos(ranked);
        if (newSlugs.size > 0) {
          setTimeout(() => {
            if (!cancelled) setRefreshingSlugs(new Set());
          }, 450);
        }
      }
    };

    const load = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
            await applyLiveRepos(parsed.repos);
            return;
          }
        }
      } catch {
        // ignore storage errors
      }

      if (!cancelled) setIsRefreshing(true);
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROJECTS_CONFIG.githubUser}/repos?per_page=100&type=owner&sort=pushed`
        );
        if (!res.ok) return;
        const apiRepos = await res.json();
        if (!Array.isArray(apiRepos)) return;

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), repos: apiRepos })
          );
        } catch {
          // ignore quota errors
        }

        await applyLiveRepos(apiRepos);
      } catch {
        // keep snapshot silently
      } finally {
        if (!cancelled) setIsRefreshing(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [liveRefresh]);

  return {
    repos,
    refreshingSlugs,
    isRefreshing,
    generatedAt: snapshot.generatedAt,
  };
}
