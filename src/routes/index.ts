import { Router } from 'express';
import { getNowPlaying } from '../services/tmdb';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const movies = await getNowPlaying();
    res.render('index', { heading: 'Now Playing', movies });
  }),
);

export default router;
