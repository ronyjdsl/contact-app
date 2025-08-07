# Contact App – Monorepo Guide

This repository contains a **backend** (Node.js + Express + TypeScript) and a **frontend** (React + Vite + TypeScript) for a simple contact management application.<br>
It also has some technical questions & answers:

- [Component + API Integration Design](./technical-questions/01-component-api-integration-design.md)
- [Security Best Practices](./technical-questions/02-security-best-practices.md)
- [Troubleshooting Scenario](./technical-questions/03-troubleshooting-scenario.md)
- [Monorepo and CI/CD Strategy](./technical-questions/04-monorepo-cicd-strategy.md)


---

## Prerequisites

- **Node.js**: v20.x or higher
- **npm**: v9.x or higher

---

## Project Structure

```
contact-app/
  backend/
    ...
  frontend/
    ...
```

---

## Backend

**Tech stack:** Node.js, Express, TypeScript, Jest

### Setup

```sh
cd backend
npm install
```

### Development

Start the backend server with hot-reload:

```sh
npm run dev
```

- The server runs on [http://localhost:3001](http://localhost:3001) by default.

### Build

Transpile TypeScript to JavaScript:

```sh
npm run build
```

### Production Start

After building:

```sh
npm start
```

### Testing

Run all backend tests (Jest):

```sh
npm test
```

Watch mode:

```sh
npm run test:watch
```

---

## Frontend

**Tech stack:** React 19, Vite, TypeScript, Vitest, Testing Library

### Setup

```sh
cd frontend
npm install
```

### Development

Start the Vite dev server:

```sh
npm run dev
```

- The app runs on [http://localhost:5173](http://localhost:5173) by default.
- The frontend expects the backend API at [http://localhost:3001](http://localhost:3001).

### Build

Build for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

### Testing

Run all frontend tests (Vitest):

```sh
npm test
```

Watch mode:

```sh
npm run test:watch
```

---

## Environment Variables

- The frontend uses `VITE_API_URL` to configure the backend API URL. By default, it falls back to `http://localhost:3001`.

---

## Linting

Frontend uses ESLint with recommended configs. To lint:

```sh
npm run lint
```
*(if you add a lint script in frontend/package.json)*

---

## Minimum Versions

- **Node.js:** v20.x or higher (required for Vite 7 and Jest 30)
- **npm:** v9.x or higher
- **TypeScript:** v5.8+ (frontend), v5.9+ (backend)
- **Vite:** v7.x (frontend)
- **React:** v19.x (frontend)
- **Jest:** v30.x (backend)
- **Vitest:** v3.x (frontend)

---

## Useful Scripts

| Location  | Script         | Description                |
|-----------|----------------|----------------------------|
| backend   | `dev`          | Start backend in dev mode  |
| backend   | `build`        | Build backend              |
| backend   | `start`        | Run built backend          |
| backend   | `test`         | Run backend tests          |
| frontend  | `dev`          | Start frontend in dev mode |
| frontend  | `build`        | Build frontend             |
| frontend  | `preview`      | Preview frontend build     |
| frontend  | `test`         | Run frontend tests         |

---

## Notes

- Make sure both backend and frontend are running for full functionality.
- For API endpoints and shared types, see [`shared/types/index.ts`](shared/types/index.ts).
- For more details, see [backend/package.json](backend/package.json) and [frontend/package.json](frontend/package.json).