import { Router } from 'express';
import { movieDetails } from '../data';
import { requireJSON } from '../middleware/requireJSON';
import { paginate, parsePage } from '../utils/pagination';

const router = Router();

// Runs for every route in this router that has a :movieId wildcard.
router.param('movieId', (_req, _res, next, movieId: string) => {
  // if only certain api keys are allowed to hit movieId, or to save analytics, do it here
  console.log(`Someone hit a route that used the movieId wildcard: ${movieId}`);
  next();
});

// GET /movie/top_rated
router.get('/top_rated', (req, res) => {
  const page = parsePage(req.query.page);
  const sorted = [...movieDetails].sort((a, b) => b.vote_average - a.vote_average);
  res.json(paginate(sorted, page));
});

// GET /movie/:movieId
// Wildcard routes must come after every fixed route like /top_rated
router.get('/:movieId', (req, res) => {
  const movie = movieDetails.find((item) => String(item.id) === req.params.movieId);
  if (!movie) {
    res.status(404).json({ msg: 'Movie ID is not found', production_companies: [] });
    return;
  }
  res.json(movie);
});

// POST /movie/:movieId/rating
router.post('/:movieId/rating', requireJSON, (req, res) => {
  const { value } = req.body as { value?: unknown };
  const rating = Number(value);
  if (!Number.isFinite(rating) || rating < 0.5 || rating > 10) {
    res.status(400).json({ msg: 'Rating must be between .5 and 10' });
    return;
  }
  res.json({ msg: 'Thank you for submitting your rating.', status_code: 200 });
});

// DELETE /movie/:movieId/rating
router.delete('/:movieId/rating', requireJSON, (_req, res) => {
  res.json({ msg: 'Rating deleted!' });
});

export default router;
