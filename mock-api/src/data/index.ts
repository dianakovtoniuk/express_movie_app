import moviesJson from './movies.json';
import movieDetailsJson from './movieDetails.json';
import peopleJson from './people.json';
import { Movie, MovieDetails, Person } from '../types';

export const movies: Movie[] = moviesJson;
export const movieDetails: MovieDetails[] = movieDetailsJson;
export const people: Person[] = peopleJson;
