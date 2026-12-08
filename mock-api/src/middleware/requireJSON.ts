import { RequestHandler } from 'express';

export const requireJSON: RequestHandler = (req, res, next) => {
  if (!req.is('application/json')) {
    res.status(415).json({ msg: 'Content type must be application/json' });
    return;
  }
  next();
};
