export const isVisibleEntry = (entry, isDev = import.meta.env.DEV) =>
  Boolean(entry) && (isDev || entry.draft !== true);

export const filterPublished = (items, isDev = import.meta.env.DEV) =>
  items.filter((item) => isVisibleEntry(item, isDev));
