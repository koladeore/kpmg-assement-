# Taskboard

A shared task list built with React, Vite, Redux Toolkit, Express and PostgreSQL.

## Start with Docker Compose

Install Docker with Compose. Run from the repository root. On first setup, copy `.env.example` to `.env` and replace both placeholders with the same random hex password for `POSTGRES_PASSWORD` and `DATABASE_URL`.

```sh
docker compose up --build -d --wait
```

Open [Taskboard](http://127.0.0.1:3000). Add a task, click its circle to complete or reopen it, and use the trash icon to delete it. Stop with `docker compose stop`. Data persists in the taskdata volume.

PostgreSQL runs sql/01-schema.sql and sql/02-seed.sql only on first initialization.

```sh
docker compose exec -T db psql -U tasks < sql/queries.sql
```

## Local development and tests

Use Node.js 22.12+ and npm. The second test command includes the PostgreSQL CRUD test.

```sh
docker compose stop app
docker compose up -d --wait db
npm ci
npm test
node --env-file=.env node_modules/vitest/vitest.mjs run
npm run api
```

In a second terminal run `npm run dev` and open the Vite URL (normally http://localhost:5173). Express serves frontend/dist and the API together in Docker.

## JSON API

| Method | Path | Success |
| --- | --- | --- |
| GET | /api/tasks | 200, newest first |
| GET | /api/tasks/:id | 200, task |
| POST | /api/tasks | 201, created task |
| PUT | /api/tasks/:id | 200, updated task |
| DELETE | /api/tasks/:id | 204, empty body |

```sh
curl -i http://127.0.0.1:3000/api/tasks -H 'Content-Type: application/json' -d '{"title":"Review tests","priority":"high"}'
```

## Project layout

- `backend/src/` contains the Express API and PostgreSQL connection. API tests live in `backend/tests/`.
- `frontend/src/` contains the React task board, RTK Query and task helpers. Helper tests live in `frontend/tests/`.
- `sql/` holds the assessment scripts. Run all npm and Docker commands from the repository root using the shared package.json.

## Limitations

Everyone shares one task list without authentication. The app loads all tasks at once, so it works best with small lists.
