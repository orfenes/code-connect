# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

pnpm workspace (`apps/*`) with two independent apps and no shared packages:

- `apps/api` — NestJS 12 backend (ESM, Vitest, oxlint type-aware). Currently the starter scaffold: `main.ts` listens on `PORT` (default 3000), `app.module.ts` is the root module, `AppController`/`AppService` are samples.
- `apps/web` — React 19 + Vite 8 + TypeScript frontend (oxlint). Currently the starter template (`src/App.tsx`, `src/main.tsx`). No API client or proxy is configured yet.

`dist/` directories are build output; don't edit them.

## Commands

Run from the repo root (root scripts delegate via `pnpm --filter`):

- `pnpm dev` — both apps in parallel; `pnpm dev:api` / `pnpm dev:web` individually
- `pnpm build` / `build:api` / `build:web` (web build runs `tsc -b` then `vite build`)
- `pnpm lint` / `lint:api` / `lint:web`
- `pnpm test` — API unit tests only (the web app has no test setup)
- `pnpm test:e2e` — API e2e (`apps/api/test/`, separate vitest config)
- `pnpm start:api` — run built API (`node dist/main`)

Single test (from `apps/api`): `pnpm vitest run src/app.controller.spec.ts` or `pnpm vitest run -t "test name"`.

Format API code with `pnpm api format` (prettier; web has no formatter configured).

## Frontend conventions (`apps/web`)

- **Atomic Design**: organize components under `src/components/` as `atoms/`, `molecules/`, `organisms/`, `templates/`, and `pages/`. Atoms are indivisible UI elements (button, input, label); molecules combine atoms; organisms combine molecules/atoms into distinct sections; templates define page layout without real data; pages are templates filled with real data. Dependencies only flow upward (an atom never imports a molecule, etc.).
- **Tailwind CSS** is the styling approach: use utility classes in JSX instead of per-component CSS files or inline styles. Tailwind is not installed yet; add it with the Vite plugin (`tailwindcss` + `@tailwindcss/vite`) and replace the starter `App.css`/`index.css` styles.

## API conventions (see `apps/api/AGENTS.md`)

- **REST principles are mandatory** for all endpoints:
  - Resource-oriented URLs with plural nouns (`/users`, `/users/:id/posts`); no verbs in paths.
  - Use HTTP methods by their semantics: `GET` (safe, idempotent), `POST` (create), `PUT` (idempotent full replace), `PATCH` (partial update), `DELETE` (idempotent). Never mutate state on `GET`.
  - Return correct status codes: `200` OK, `201` Created (with a `Location` header), `204` No Content (e.g. delete), `400` validation error, `401`/`403` auth, `404` not found, `409` conflict, `422` semantic validation error.
  - Stateless requests: no server-side session state; each request carries what it needs.
  - JSON representations with consistent error bodies; honor content negotiation (`Accept`/`Content-Type`).
  - Collections support pagination, filtering and sorting via query parameters.
  - Version the API (e.g. URI prefix `/v1` or header) and keep it consistent.
  - Prefer hypermedia links where useful (HATEOAS) and cacheable responses (`ETag`/`Cache-Control`) for `GET`.

- NestJS here is newer than most training data; docs index at https://docs.nestjs.com/llms.txt. Check first-party `@nestjs/*` packages before adding third-party libraries.
- The project is ESM: relative imports must end in `.js`, no `__dirname` (use `import.meta.dirname`), and mocks use `vi.fn()`, not `jest.fn()`.
- Validation: prefer `StandardSchemaValidationPipe` with `@Body({ schema })` (Zod/Valibot/etc.); `class-validator` via `ValidationPipe` also works.
- Unit tests live beside code as `*.spec.ts`; e2e tests in `apps/api/test/`. Cover changed behaviour with focused tests rather than broad e2e suites.
- Production telemetry goes to NestJS Observe, but `ObserveModule` is not registered yet (`npx @nestjs/observe link` sets it up).

## Git

Both apps use [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<optional scope>): <description>`, with types such as `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `build`, `ci`, `perf`, `style`. Use the app as scope when relevant (e.g. `feat(api): add users endpoint`, `fix(web): correct button focus state`). Mark breaking changes with `!` or a `BREAKING CHANGE:` footer.
