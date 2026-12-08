export interface MovieSummary {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
}

export interface ProductionCompany {
  id: number;
  name: string;
}

export interface MovieDetails {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  homepage: string | null;
  poster_path: string | null;
  imdb_id: string | null;
  budget: number;
  revenue: number;
  release_date: string;
  production_companies: ProductionCompany[];
}

export interface Person {
  id: number;
  name: string;
  known_for: MovieSummary[];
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
  // the mock API reports problems as { msg }
  msg?: string;
}
