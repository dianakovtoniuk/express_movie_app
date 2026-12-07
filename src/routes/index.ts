import { Router } from 'express';
import { getMovie, getNowPlaying, searchMovies, searchPersonMovies } from '../services/tmdb';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

interface SearchBody {
  movieSearch?: string;
  cat?: string;
}

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const movies = await getNowPlaying();
    res.render('index', { heading: 'Now Playing', movies });
  }),
);

// :id is a wildcard segment, available as req.params.id
router.get(
  '/movie/:id',
  asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
      next();
      return;
    }
    const movie = await getMovie(id);
    res.render('single-movie', { movie });
  }),
);

// cat is either "movie" or "person"
router.post(
  '/search',
  asyncHandler(async (req, res) => {
    const { movieSearch = '', cat = 'movie' } = req.body as SearchBody;
    const query = movieSearch.trim();
    if (!query) {
      res.redirect('/');
      return;
    }
    const movies = cat === 'person' ? await searchPersonMovies(query) : await searchMovies(query);
    res.render('index', { heading: `Search results for “${query}”`, movies });
  }),
);

export default router;
