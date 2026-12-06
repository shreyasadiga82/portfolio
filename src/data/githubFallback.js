import snapshot from '../data/generated/repos.json';
import { PROFILE } from './profile';

const snapshotRepos = Array.isArray(snapshot.repos) ? snapshot.repos : [];

export const GITHUB_FALLBACK = {
  profile: {
    login: PROFILE.githubUsername,
    html_url: PROFILE.githubUrl,
    public_repos: snapshotRepos.length || null,
    followers: null,
  },
  repos: snapshotRepos.slice(0, 6).map((r) => ({
    id: r.slug,
    name: r.name,
    description: r.description,
    language: r.language,
    html_url: r.url,
    updated_at: r.pushedAt,
  })),
  events: [],
};
