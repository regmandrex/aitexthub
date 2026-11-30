export const BLOG_PAGE_SIZE = 10;

export type BlogSearchParams = { page?: string | string[] };

export function getBlogPage(params: BlogSearchParams, postCount: number) {
  const raw = params.page;
  const page = raw === undefined ? 1 : typeof raw === 'string' && /^[1-9]\d*$/.test(raw) ? Number(raw) : NaN;
  const totalPages = Math.max(1, Math.ceil(postCount / BLOG_PAGE_SIZE));
  return Number.isSafeInteger(page) && page <= totalPages ? page : null;
}

export function blogPageHref(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}?page=${page}`;
}
