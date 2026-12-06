export const GITHUB_USER = 'shreyasadiga82';

// Repos listed here are permanently excluded from the portfolio (e.g., demo/duplicate repos).
export const PROJECTS_CONFIG = {
  githubUser: GITHUB_USER,
  hiddenRepos: ['campus-marketplace', 'portfolio'],
  includeForks: false,
  includeArchived: false,
  excludeProfileRepo: true,
  excludeTopic: 'no-portfolio',
  featuredTopic: 'portfolio-featured',
  minScoreThreshold: 25,
};
