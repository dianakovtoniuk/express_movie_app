// Everything here can be overridden with environment variables, so the app can
// talk to the real TMDB (default) or to the local mock API (see .env.local).
export const config = {
  port: Number(process.env.PORT) || 3005,
  apiKey: process.env.API_KEY ?? process.env.TMDB_API_KEY ?? '1fb720b97cc13e580c2c35e1138f90f8',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://api.themoviedb.org/3',
  // TMDB serves "now playing" at /movie/now_playing, the mock API at /most_popular
  nowPlayingPath: process.env.NOW_PLAYING_PATH ?? '/movie/now_playing',
  imageBaseUrl: process.env.IMAGE_BASE_URL ?? 'https://image.tmdb.org/t/p/w300',
};
