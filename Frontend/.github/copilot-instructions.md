<!-- Auto-generated guidance for AI coding agents working on this repository. -->
# Copilot Instructions — university-website

Purpose: concise, repo-specific tips to help an AI coding agent be productive immediately.

- **Project type & entrypoints:** Angular 18 single-page app with SSR support.
  - Client bootstrap: [src/main.ts](src/main.ts)
  - Server bootstrap (Universal): [src/main.server.ts](src/main.server.ts)
  - Express SSR server: [server.ts](server.ts)

- **Quick commands (discoverable in `package.json`):**
  - Dev server: `npm run start` → runs `ng serve` (default port 4200).
  - Build (browser): `npm run build` → `ng build` (outputs to `dist/university-website`).
  - Watch/dev build: `npm run watch` → `ng build --watch --configuration development`.
  - Unit tests: `npm run test` → `ng test` (Karma).
  - Serve SSR (expects a built SSR bundle): `npm run serve:ssr:university-website` → `node dist/university-website/server/server.mjs`.
    - Note: ensure the build produced the server bundle under `dist/university-website/server/` before running this script.

- **Architecture & patterns (high-value, concrete):**
  - Standalone-component style: the app uses `bootstrapApplication(...)` instead of NgModules (see [src/main.ts](src/main.ts)).
  - Application configuration lives in `src/app/app.config.ts` and server additions in `src/app/app.config.server.ts` (see `mergeApplicationConfig` pattern).
  - Routing: `provideRouter(routes, withInMemoryScrolling(...))` in `app.config.ts` — the router is provided as an application provider.
  - HTTP: `provideHttpClient()` is used for HTTP services; services are under `src/app/services/` and models under `src/app/models/`.
  - Icons: `lucide-angular` icons are wired via `importProvidersFrom(LucideAngularModule.pick(icons))` in `src/main.ts` — follow this pattern when adding icon providers.
  - SSR: server uses `@angular/ssr`'s `CommonEngine` in `server.ts` and calls the default export from `src/main.server.ts` as the bootstrap function.

- **Files & folders to inspect for concrete examples:**
  - App config: [src/app/app.config.ts](src/app/app.config.ts)
  - Server config: [src/app/app.config.server.ts](src/app/app.config.server.ts)
  - Routes: [src/app/app.routes.ts](src/app/app.routes.ts)
  - Express SSR glue: [server.ts](server.ts)
  - Components: [src/app/components/](src/app/components/) (follow existing component structure: `components/<feature>/...`)
  - Admin area: [src/app/admin/](src/app/admin/) (routes, guards, and subcomponents follow a predictable layout)
  - Static/public assets: `public/` (served as-is) and `src/assets/` (Angular asset pipeline)
  - Tailwind config: [tailwind.config.js](tailwind.config.js)

- **Project-specific conventions to follow when editing code:**
  - Prefer standalone components + `bootstrapApplication` over creating NgModules.
  - Add global providers in `app.config.ts`; add server-only providers in `app.config.server.ts` and merge via `mergeApplicationConfig`.
  - When introducing icons/providers, follow the `importProvidersFrom(LucideAngularModule.pick(icons))` approach used in `src/main.ts`.
  - Static content should go to `public/` if intended to be served as-is (see `angular.json` assets config).
  - For SSR-safe changes: avoid direct DOM/window usage in top-level code; follow existing provider-based patterns and use server rendering helpers from `@angular/platform-server`.

- **Build & debug hints (concrete):**
  - Dev: `npm run start` then open `http://localhost:4200/`.
  - SSR local run: build artifacts must include the server bundle at `dist/university-website/server/server.mjs`; then run `npm run serve:ssr:university-website`. The server listens on `PORT` (env) or defaults to `4000` (see `server.ts`).
  - Tests: `npm run test` runs Karma; tests may reference Flowbite script (configured in `angular.json` test options).

- **External integrations & dependencies:**
  - Server-side rendering: `@angular/ssr`, `@angular/platform-server`, and Express.
  - UI helpers: `flowbite`, `tailwindcss`, and `lucide-angular`.
  - TypeScript + Angular CLI tooling: see `devDependencies` in `package.json` for exact versions.

- **How AI should propose changes (practical guidance):**
  - Small, focused edits: prefer changing or adding single components/providers and include test or a smoke-check where feasible.
  - When modifying server/SSR code, validate by describing the local steps to reproduce (build → run SSR script) in the PR description.
  - Preserve existing patterns: follow `app.config` provider merge, standalone component bootstrapping, and the established folder layout.

If any of the above sections are unclear or you want stronger examples (e.g., a minimal PR patch for adding a provider or a sample SSR-safe service), tell me which area to expand.
<!-- Copilot / AI agent instructions for the university-website repo -->
# Copilot instructions — university-website

Purpose
- Provide quick, actionable guidance for AI coding agents to be productive in this repo.

Big picture
- This is an Angular (v18) website with optional SSR support. The frontend lives in `src/` and follows a standard Angular app structure.
- Server-side entry points: `server.ts` (project root) and `src/main.server.ts` — these are used for SSR/Express integration when producing and serving `dist/.../server.mjs`.

Key directories and files (start here)
- `src/app/` — main application code: components, services, models, routes, and admin area.
- `src/app/components/` — UI components grouped by feature (e.g., `programs`, `news-events`, `admissions`).
- `src/app/services/` — data/service layer used by components (look for HTTP data fetching patterns here).
- `src/app/models/` — TypeScript models used across the app (`news-events.model.ts`, `program.model.ts`, `student.model.ts`).
- `src/app/admin/` — admin routes, components and `guards/` (notably `auth.guard.ts`) — editing here affects auth+protected UI.
- `src/app/app.routes.ts`, `src/app/app.config.ts`, `src/app/app.config.server.ts` — central routing and app-level configuration.
- `package.json` — available npm scripts: `start` (dev server), `build`, `watch`, `test`, and `serve:ssr:university-website` (serves built SSR output).

Developer workflows & commands
- Dev server: `npm run start` (invokes `ng serve`) — use this for iterative UI development on `http://localhost:4200`.
- Build: `npm run build` produces `dist/` (standard Angular build).
- Tests: `npm run test` (Karma) — unit tests live next to components (e.g., `*.spec.ts`).
- SSR/run built server: after building server bundle, `npm run serve:ssr:university-website` runs `node dist/university-website/server/server.mjs`.

Project-specific patterns and conventions
- Feature folders under `src/app/components/<feature>/` contain `*.component.ts`, `*.component.html`, `*.component.css`, and `*.spec.ts` next to each other.
- Data flow: components call services in `src/app/services/` which return typed models from `src/app/models/`.
- Admin area is separated under `src/app/admin/` with distinct route files (`admin.routes.ts`) and guards in `admin/guards/` — prefer editing routes or guards here for admin-only concerns.
- Configuration split: `app.config.ts` (client-side) vs `app.config.server.ts` (server-side) — when changing runtime config consider both.

Integration points & external dependencies
- SSR/Express: `server.ts` (root) + `@angular/ssr` + `express` — changes to server or universal code must preserve server bundle entry points.
- UI libs: `flowbite`, `lucide-angular`, `tailwindcss` — styling uses Tailwind and Flowbite components; avoid removing Tailwind classes when refactoring templates.

Editing guidelines for AI agents
- Preserve component file structure when adding/removing features (keep `.ts`, `.html`, `.css`, `.spec.ts` co-located).
- When modifying data flows, update matching `models/*.ts` and `services/*.ts` to keep type alignment.
- For routing changes, update `src/app/app.routes.ts` and, if admin-related, `src/app/admin/admin.routes.ts`.
- For SSR or server-side changes, check `src/main.server.ts` and `server.ts` for compatibility with the `serve:ssr` entry.

Examples (where to look)
- New component: `src/app/components/programs/programs.component.ts` (pattern: component + HTML + CSS + spec).
- Auth guard: `src/app/admin/guards/auth.guard.ts` — used by admin routes to gate access.
- Service-example: `src/app/services/news-events.service.ts` and model `src/app/models/news-events.model.ts`.

When uncertain
- Prefer minimal, incremental edits and run `npm run start` or `npm run test` locally to validate behavior.
- If SSR or server changes are required, check `package.json` for `serve:ssr:university-website` and `server.ts` to avoid breaking the server entry.

What I merged/assumed
- There were no existing `.github` AI instruction files. This file is minimal, actionable, and tied to concrete files in the repo.

Feedback
- If you want more detail (PR guidelines, testing matrix, or CI steps), tell me where CI is defined or share an expected workflow and I'll extend this.
