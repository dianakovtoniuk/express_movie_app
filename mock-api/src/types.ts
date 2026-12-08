export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  most_popular?: boolean;
}

export interface MovieDetails {
  id: number;
  title: string;
  vote_average: number;
}

export interface Person {
  id: number;
  name: string;
  known_for: unknown[];
}
