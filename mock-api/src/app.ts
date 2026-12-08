import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { requireApiKey } from './middleware/requireApiKey';
import indexRouter from './routes/index';
import movieRouter from './routes/movie';
import searchRouter from './routes/search';

interface HttpError extends Error {
  status?: number;
}

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// every route below needs ?api_key=...
app.use(requireApiKey);

// /most_popular
app.use('/', indexRouter);
// /movie/...
app.use('/movie', movieRouter);
// /search/...
app.use('/search', searchRouter);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ msg: 'Not found' });
});

app.use((err: HttpError, _req: Request, res: Response, _next: NextFunction) => {
  res.status(err.status ?? 500).json({ msg: err.message });
});

export default app;
