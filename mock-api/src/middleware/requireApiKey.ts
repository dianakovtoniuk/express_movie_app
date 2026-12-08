import { RequestHandler } from 'express';
import { config } from '../config';

// Cut off the response if the api key is bad.
export const requireApiKey: RequestHandler = (req, res, next) => {
  if (req.query.api_key !== config.apiKey) {
    // Unauthorized is 401, NOT a 200
    res.status(401).json({
      status_code: 7,
      status_message: 'Invalid API key: You must be granted a valid key.',
    });
    return;
  }
  next();
};
