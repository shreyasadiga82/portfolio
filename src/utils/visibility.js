export const shouldShowDrafts = (search) => {
  if (!import.meta.env.DEV) return false;
  const query =
    typeof search === 'string'
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';
  return new URLSearchParams(query).get('drafts') === '1';
};

export const isVisibleEntry = (entry, showDrafts = shouldShowDrafts()) =>
  Boolean(entry) && (showDrafts || entry.draft !== true);

export const filterPublished = (items, showDrafts = shouldShowDrafts()) =>
  items.filter((item) => isVisibleEntry(item, showDrafts));
