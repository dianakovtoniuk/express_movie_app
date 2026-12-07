import path from 'path';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import indexRouter from './routes/index';

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/', indexRouter);

export default app;
