import path from 'path';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config';
import indexRouter from './routes/index';

interface HttpError extends Error {
  status?: number;
}

const app = express();

app.set('views', path.join(__dirname, '..', 'views'));
app.set('view engine', 'ejs');
app.locals.imageBaseUrl = config.imageBaseUrl;

// Bootstrap, jQuery and Google Fonts are loaded from CDNs, so CSP must allow them.
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'script-src': ["'self'", 'https://cdn.jsdelivr.net'],
        'style-src': ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net', 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://cdn.jsdelivr.net', 'https://fonts.gstatic.com'],
        'img-src': ["'self'", 'data:', new URL(config.imageBaseUrl).origin],
        'upgrade-insecure-requests': null,
      },
    },
  }),
);
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/', indexRouter);

// anything that reaches this point has no matching route
app.use((_req: Request, _res: Response, next: NextFunction) => {
  const err: HttpError = new Error('Page not found');
  err.status = 404;
  next(err);
});

app.use((err: HttpError, req: Request, res: Response, _next: NextFunction) => {
  const status = err.status ?? 500;
  res.status(status).render('error', {
    status,
    message: err.message,
    stack: req.app.get('env') === 'development' ? err.stack : '',
  });
});

export default app;
