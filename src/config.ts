export const config = {
  port: Number(process.env.PORT) || 3005,
  apiKey: process.env.TMDB_API_KEY ?? '1fb720b97cc13e580c2c35e1138f90f8',
  apiBaseUrl: 'https://api.themoviedb.org/3',
  imageBaseUrl: 'https://image.tmdb.org/t/p/w300',
};
