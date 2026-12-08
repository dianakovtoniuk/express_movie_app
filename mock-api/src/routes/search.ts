import { Router } from 'express';
import { movies, people } from '../data';
import { queryRequired } from '../middleware/queryRequired';

const router = Router();

// This middleware is used by ALL routes in THIS router.
router.use(queryRequired);

// GET /search/movie?query=
router.get('/movie', (req, res) => {
  const term = String(req.query.query).toLowerCase();
  const results = movies.filter(
    (movie) => movie.title.toLowerCase().includes(term) || movie.overview.toLowerCase().includes(term),
  );
  res.json({ results });
});

// GET /search/person?query=
router.get('/person', (req, res) => {
  const term = String(req.query.query).toLowerCase();
  const results = people.filter((person) => person.name.toLowerCase().includes(term));
  res.json({ results });
});

export default router;
