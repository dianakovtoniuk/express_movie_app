import { Router } from 'express';
import { getMovie, getNowPlaying } from '../services/tmdb';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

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

export default router;
