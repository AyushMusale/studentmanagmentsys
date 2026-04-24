# Student Management System (Node + Express)

Clean-ish architecture starter in plain JavaScript:

- `src/app.js`: Express app (middlewares + routes)
- `src/server.js`: HTTP server entry
- `src/config/`: environment config
- `src/interfaces/http/`: routes + controllers (delivery layer)
- `src/application/`: use-cases (business workflows)
- `src/domain/`: entities (core domain objects)
- `src/infrastructure/`: repositories/adapters (DB, in-memory, etc.)

## Run

1. Install deps

```bash
npm i
```

2. Start dev server

```bash
npm run dev
```

## Endpoints

- `GET /health`
- `GET /api/students`
- `POST /api/students`  (JSON: `{ "name": "Ayush" }`)

