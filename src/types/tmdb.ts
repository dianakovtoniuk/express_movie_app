export interface MovieSummary {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
}

export interface Paginated<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbErrorBody {
  status_code?: number;
  status_message?: string;
}
