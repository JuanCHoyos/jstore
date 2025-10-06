export interface ApiResponse<T> {
  data: T;
  message: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  totalPages: number;
  page: number;
}
