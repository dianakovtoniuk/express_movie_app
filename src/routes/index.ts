import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.render('index', { heading: 'Now Playing', movies: [] });
});

export default router;
