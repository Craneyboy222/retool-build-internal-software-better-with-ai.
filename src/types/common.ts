/* Common types */

/**
 * Pagination parameters.
 */
export interface Pagination {
  page: number;
  pageSize: number;
}

/**
 * Response wrapper for paginated data.
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Sort order enumeration.
 */
export type SortOrder = 'asc' | 'desc';