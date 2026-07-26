export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export function parsePagination(rawPage?: string, rawLimit?: string, defaultLimit = 50, maxLimit = 100): PaginationParams {
  const pageNum = Number(rawPage);
  const limitNum = Number(rawLimit);
  const page = Number.isInteger(pageNum) && pageNum > 0 ? pageNum : 1;
  const limit = Number.isInteger(limitNum) && limitNum > 0 ? Math.min(limitNum, maxLimit) : defaultLimit;
  return { page, limit, offset: (page - 1) * limit };
}
