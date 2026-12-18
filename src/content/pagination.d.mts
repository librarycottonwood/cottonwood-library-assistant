/** Numbered pages for long lists: see pagination.mjs. */
export const PAGE_SIZE: number;
export function pageCount(count: number, size?: number): number;
export function pageItems<T>(items: T[], page: number, size?: number): T[];
export function pageHref(base: string, page: number): string;
export function pageNumbers(current: number, total: number): (number | null)[];
export function laterPages(count: number, size?: number): { params: { page: string }; props: { page: number } }[];
