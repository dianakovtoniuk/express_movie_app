# Movie App

A movie browsing app built with Express and TypeScript. It lists movies that are now playing, shows details for a single movie, and searches by movie title or actor. Data comes either from [TMDB](https://www.themoviedb.org/documentation/api) or from the bundled local mock API.

## Requirements

- Node.js 20.6 or newer
- npm

## Quick start (TMDB)

```bash
npm install
npm run build
npm start
```

Open http://localhost:3005.

For development with auto-restart:

```bash
npm run dev
```

## Running against the local mock API

The `mock-api/` folder contains a small Express API that mimics the parts of TMDB used by the app.

Terminal 1 — start the mock API (port 3030):

```bash
cd mock-api
npm install
npm run build
npm start
```

Terminal 2 — start the app with the local settings from `.env.local`:

```bash
npm install
npm run build
npm run start:local
```

## Environment variables

| Variable           | Default                            | Description                                   |
| ------------------ | ---------------------------------- | --------------------------------------------- |
| `PORT`             | `3005`                             | Port the app listens on                       |
| `API_KEY`          | built-in TMDB key                  | API key sent as `api_key`                     |
| `API_BASE_URL`     | `https://api.themoviedb.org/3`     | Base URL of the movie API                     |
| `NOW_PLAYING_PATH` | `/movie/now_playing`               | Path used for the home page list              |
| `IMAGE_BASE_URL`   | `https://image.tmdb.org/t/p/w300`  | Base URL for poster images                    |

`TMDB_API_KEY` is also accepted as an alias for `API_KEY`.

Use your own TMDB key if the built-in one stops working.

## Scripts

| Script                | Description                                      |
| --------------------- | ------------------------------------------------ |
| `npm run build`       | Compile TypeScript to `dist/`                    |
| `npm start`           | Run the compiled app                             |
| `npm run start:local` | Run the compiled app with `.env.local`           |
| `npm run dev`         | Run from `src/` with auto-restart                |

## App routes

| Method | Path          | Description                                              |
| ------ | ------------- | -------------------------------------------------------- |
| GET    | `/`           | Movies now playing                                       |
| GET    | `/movie/:id`  | Movie details with a modal for extra information         |
| POST   | `/search`     | Search. Body: `movieSearch` and `cat` (`movie`/`person`) |

Unknown routes render a 404 page; API failures render an error page.

## Mock API

Runs on http://localhost:3030. Every request needs `?api_key=123456789` (override with `MOCK_API_KEY`).

| Method | Path                         | Description                                   |
| ------ | ---------------------------- | --------------------------------------------- |
| GET    | `/`                          | List of endpoints                             |
| GET    | `/most_popular`              | Popular movies, supports `?page=`             |
| GET    | `/movie/top_rated`           | Movies sorted by rating, supports `?page=`    |
| GET    | `/movie/:movieId`            | Movie details                                 |
| POST   | `/movie/:movieId/rating`     | Submit a rating, JSON body `{ "value": 8 }`   |
| DELETE | `/movie/:movieId/rating`     | Delete a rating (requires JSON content type) |
| GET    | `/search/movie?query=`       | Search movies by title or overview            |
| GET    | `/search/person?query=`      | Search people by name                         |

Example:

```bash
curl "http://localhost:3030/most_popular?api_key=123456789"
curl -X POST "http://localhost:3030/movie/315635/rating?api_key=123456789" \
  -H "Content-Type: application/json" \
  -d '{"value": 8}'
```

Status codes: `401` invalid key, `400` missing query or invalid rating, `404` unknown movie or route, `415` wrong content type.

## Project structure

```
.
├── src/
│   ├── app.ts                 Express setup, security headers, error handling
│   ├── server.ts              Entry point
│   ├── config.ts              Settings read from environment variables
│   ├── routes/index.ts        Home, movie and search routes
│   ├── services/tmdb.ts       Typed API client
│   ├── types/tmdb.ts          API response types
│   └── utils/asyncHandler.ts  Forwards async errors to Express
├── views/                     EJS templates (head, navbar, index, single-movie, error)
├── public/stylesheets/        CSS
├── mock-api/                  Local mock API (own package.json)
│   └── src/
│       ├── app.ts
│       ├── server.ts
│       ├── config.ts
│       ├── types.ts
│       ├── data/              Movies, movie details and people (JSON)
│       ├── middleware/        requireApiKey, requireJSON, queryRequired
│       ├── routes/            index, movie, search
│       └── utils/pagination.ts
├── .env.local                 Settings for the local mock API
├── package.json
└── tsconfig.json
```

## Tech stack

Express 4, TypeScript, EJS, Helmet, Morgan, Bootstrap 3 (CDN).
