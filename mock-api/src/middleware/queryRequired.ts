import { RequestHandler } from 'express';

export const queryRequired: RequestHandler = (req, res, next) => {
  const searchTerm = req.query.query;
  if (typeof searchTerm !== 'string' || searchTerm.trim() === '') {
    res.status(400).json({ msg: 'Query is required.' });
    return;
  }
  next();
};
