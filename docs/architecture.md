# App Architecture

This project is now structured like an application rather than a single demo script.

## Current layers

- `src/data/`
  - Static bundled problem records used for local prototyping.
- `src/core/`
  - Pure business logic for importing problems, applying help-level rules, and managing the practice-session domain model.
- `src/server/`
  - Backend service adapters and API-facing import logic.
- `src/client/`
  - DOM wiring and rendering for the browser UI.
- `src/tests/`
  - Node-based tests for pure logic without any external dependencies.

## Why this structure

The split lets us swap implementation details later without rewriting the whole app:

- `src/data/problems.js` can become a real import service or database adapter.
- `src/server/importService.js` now sits between the browser and import logic, and can later swap local records for a database or third-party provider.
- `src/core/practiceSession.js` can stay stable even as storage, backend, and UI layers change.
- `src/client/` can be migrated into React or Next components with most business logic preserved.
- `src/tests/` gives us a stable safety net while we replace prototype pieces.

## Planned Next.js mapping

When we convert to a framework app, the mapping would look like this:

- `src/client/app.js` -> `app/page.tsx` and feature components
- `src/client/render.js` -> component-level rendering/state
- `src/core/*.js` -> `lib/` or `src/features/*/model`
- `src/data/problems.js` -> `lib/data/` or server-side route handlers

## Recommended next build steps

1. Add a real session model with saved drafts and hint history persistence.
2. Introduce a real editor component such as Monaco.
3. Add a backend import route and execution route.
4. Replace mocked hints with LLM-backed coaching that respects help levels.
5. Convert the UI shell into React or Next once package installation is available.
