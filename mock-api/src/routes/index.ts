import { Router } from 'express';
import { movies } from '../data';
import { paginate, parsePage } from '../utils/pagination';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    name: 'Movie API',
    endpoints: [
      'GET /most_popular',
      'GET /movie/top_rated',
      'GET /movie/:movieId',
      'POST /movie/:movieId/rating',
      'DELETE /movie/:movieId/rating',
      'GET /search/movie?query=',
      'GET /search/person?query=',
    ],
  });
});

router.get('/most_popular', (req, res) => {
  const page = parsePage(req.query.page);
  const popular = movies.filter((movie) => movie.most_popular);
  res.json({ page, results: paginate(popular, page) });
});

export default router;
