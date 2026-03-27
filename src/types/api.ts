export type ApiResponse<T> = {
  data: T;
  error?: string;
};

export type Paginated<T> = {
  data: T[];
  total: number;
  page: number;
  perPage: number;
};
