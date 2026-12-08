import { config } from '../config';
import { MovieDetails, MovieSummary, Paginated, Person, TmdbErrorBody } from '../types/tmdb';

export class TmdbError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'TmdbError';
  }
}

function errorMessage(body: unknown, fallback: string): string {
  if (typeof body === 'string') {
    return body;
  }
  const error = body as TmdbErrorBody | null;
  return error?.status_message ?? error?.msg ?? fallback;
}

async function tmdbGet<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(config.apiBaseUrl + path);
  url.searchParams.set('api_key', config.apiKey);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new TmdbError('Could not reach the movie API', 502);
  }

  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message = errorMessage(body, `API responded with ${response.status}`);
    throw new TmdbError(message, response.status === 404 ? 404 : 502);
  }

  return body as T;
}

export function withPoster(items: MovieSummary[]): MovieSummary[] {
  return items.filter((item) => item.poster_path);
}

export async function getNowPlaying(): Promise<MovieSummary[]> {
  const data = await tmdbGet<Paginated<MovieSummary>>(config.nowPlayingPath);
  return withPoster(data.results);
}

export async function getMovie(id: string): Promise<MovieDetails> {
  const movie = await tmdbGet<MovieDetails>(`/movie/${encodeURIComponent(id)}`);
  // the mock API used to answer 200 with { msg } for unknown ids
  if (!movie.title) {
    throw new TmdbError('Movie ID is not found', 404);
  }
  return movie;
}

export async function searchMovies(query: string): Promise<MovieSummary[]> {
  const data = await tmdbGet<Paginated<MovieSummary>>('/search/movie', { query });
  return withPoster(data.results);
}

// A person result carries their best-known movies in known_for.
export async function searchPersonMovies(query: string): Promise<MovieSummary[]> {
  const data = await tmdbGet<Paginated<Person>>('/search/person', { query });
  return withPoster(data.results[0]?.known_for ?? []);
}
