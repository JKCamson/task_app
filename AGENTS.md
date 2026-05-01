# AGENTS.md

Code-organization guide for any agent working in this repository.
Read this before writing or modifying code.

This file is intentionally general so an AI agent can integrate the project safely without dumping everything into one file.
Its purpose is to keep the codebase modular, consistent, and easy to extend.

---

## Core principles

- Keep files small and focused.
- One file should usually have one responsibility.
- Prefer composition over large monoliths.
- Reuse existing patterns before creating new ones.
- Move shared logic into reusable modules instead of copying it.
- Separate UI, business logic, data access, and side effects.
- When in doubt, split the work into smaller files.

---

## Suggested project layout

```text
project-root/
├── src/
│   ├── components/        # Reusable UI pieces or feature sections.
│   ├── pages/             # Page-level modules or route screens.
│   ├── services/          # API calls, data fetching, external integrations.
│   ├── hooks/             # Shared hooks or stateful helpers.
│   ├── utils/             # Pure utility functions.
│   ├── styles/            # Styles organized by concern.
│   ├── assets/            # Static images, icons, fonts, and media.
│   ├── config/            # Constants, feature flags, app settings.
│   ├── state/             # Global state or store modules.
│   └── main.*             # Thin application entry point.
├── docs/                  # Specs, plans, and implementation notes.
├── api/                   # Serverless endpoints or backend handlers.
├── public/                # Public static files.
└── package.json
```

If the repository already uses a different structure, follow the existing structure first and only add folders when the current one becomes unclear.

---

## Where code should go

| You are adding... | Put it in | Notes |
|---|---|---|
| A reusable UI block | `src/components/` | Keep it presentational and small. |
| A full page or route | `src/pages/` | Page modules can compose components. |
| Data fetching or API integration | `src/services/` | Keep network code out of UI files. |
| Shared helper logic | `src/utils/` | Make functions pure when possible. |
| State management logic | `src/state/` | Keep store logic isolated. |
| Styling for one feature | `src/styles/` | Split by component or feature. |
| Config values and constants | `src/config/` | Keep environment-dependent values centralized. |
| Static media | `src/assets/` or `public/` | Use `public/` for files served as-is. |
| Server-side logic | `api/` or backend folder | Keep it separate from frontend code. |

---

## File organization rules

### Components
- Components should be small and reusable.
- Avoid embedding large chunks of logic directly in UI files.
- If a component becomes too large, split it into subcomponents or helpers.
- Keep rendering separate from data transformation.

### Pages
- Pages should assemble features, not contain all feature logic themselves.
- A page should import components and services rather than duplicating them.
- If a page grows too large, extract feature sections into components.

### Services
- Put API calls, persistence logic, and third-party integrations here.
- Services should not directly manipulate the UI.
- Keep one integration per file when possible.

### Utilities
- Use utilities for pure functions only.
- Do not place DOM logic, network code, or app state in utilities.
- If a utility starts depending on too many things, move it into a service or feature module.

### Styles
- Keep styles split by concern.
- Prefer feature-level or component-level styles over one massive stylesheet.
- Global tokens, resets, and base styles should be separated from component styles.

### State
- Keep global or shared state in one clear location.
- Avoid spreading state mutations across multiple folders.
- Export state actions or methods instead of mutating state directly from many places.

---

## Separation rules

- UI files should focus on rendering.
- Service files should focus on data and integration.
- Utility files should focus on pure transformation logic.
- Backend files should focus on request handling and response shaping.
- Do not mix all of these concerns in one file.

If a feature needs UI, state, and network behavior, split it across separate modules.

---

## Adding a new feature

When introducing a new feature:

1. Identify the smallest logical pieces.
2. Decide which piece is UI, which is logic, and which is data access.
3. Create separate files for each part.
4. Reuse shared helpers when possible.
5. Add styles in a matching style file instead of expanding a global file.
6. Keep the entry point thin and let feature modules do the work.

Example:
- `src/components/TaskList.js` for UI.
- `src/services/tasks.js` for task persistence.
- `src/utils/taskFormat.js` for pure helpers.
- `src/styles/task-list.css` for styling.

---

## Dependency guidance

- Prefer existing dependencies before adding new ones.
- Do not add a library just to avoid organizing code.
- If a new dependency is necessary, document why it is needed.
- Keep frontend and backend dependencies in the correct package area for the repo.

---

## Change management

For a small change:
- Update only the files that are directly affected.
- Keep the diff minimal.

For a larger change:
- Split the work into stages.
- Add new modules instead of growing existing ones.
- Update any related docs or configuration files.
- Verify the build after structural changes.

If a file is getting too large, that is a signal to extract a module.

---

## What not to do

- Do not put unrelated features in the same file.
- Do not place data fetching inside pure utility files.
- Do not put rendering logic inside services.
- Do not keep business rules buried inside UI event handlers.
- Do not create a single oversized "manager" or "helper" file for everything.
- Do not duplicate the same logic in multiple places.
- Do not add new folders unless they improve clarity.

---

## Working rule for AI agents

Before making code changes, identify:
- what is being rendered,
- what data is being fetched or transformed,
- what needs to be stored,
- what needs to be styled,
- and what can be shared.

Then place each concern in its own module.

If a task can be done without creating a new abstraction, keep it simple.
If a task is becoming broad, split it earlier rather than later.
