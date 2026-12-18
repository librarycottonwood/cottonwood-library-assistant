// Splits long lists (news, newsletters, upcoming events) into numbered pages, so years of posts stay quick to load
// and easy to browse. Page 1 keeps the list's own address; later pages add `page/<n>/` (/news/page/2/).

/** How many items each list page shows: four rows of three cards, or twelve news rows. */
export const PAGE_SIZE = 12;

/** Number of pages for `count` items (at least one, so an empty list still has its page). */
export function pageCount(count, size = PAGE_SIZE) {
  return Math.max(1, Math.ceil(count / size));
}

/** The items on page `page` (counted from 1). */
export function pageItems(items, page, size = PAGE_SIZE) {
  return items.slice((page - 1) * size, page * size);
}

/** Address of page `page` of the list at `base` (which ends in a slash). */
export function pageHref(base, page) {
  if (!base.endsWith('/')) throw new Error(`List address ${base} must end with a slash.`);
  return page <= 1 ? base : `${base}page/${page}/`;
}

/**
 * Which page numbers a pager shows: always the first and last, the current page and its neighbours, and `null`
 * for a gap. A gap of a single page shows that page instead (1 2 3 4 5, never 1 … 3 4 5).
 */
export function pageNumbers(current, total) {
  const shown = new Set([1, total, current - 1, current, current + 1].filter(page => page >= 1 && page <= total));
  const sorted = [...shown].sort((a, b) => a - b);
  const result = [];
  for (const page of sorted) {
    const previous = result.at(-1);
    if (typeof previous === 'number' && page - previous === 2) result.push(previous + 1);
    else if (typeof previous === 'number' && page - previous > 2) result.push(null);
    result.push(page);
  }
  return result;
}

/** Static paths for pages 2 and up of a list (page 1 is the list's index page). */
export function laterPages(count, size = PAGE_SIZE) {
  return Array.from({ length: pageCount(count, size) - 1 }, (_, index) => ({ params: { page: String(index + 2) }, props: { page: index + 2 } }));
}
