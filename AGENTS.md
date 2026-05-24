# AGENTS.md

Guidance for AI agents working in this repository.

## Project

Angular memory card game (`angular_memory`). Standalone components, signals, SSR, Tailwind CSS v4.

| Area | Choice |
|------|--------|
| Framework | Angular 21 |
| Styling | Tailwind v4 (`src/styles.css`, `@import 'tailwindcss'`) |
| Font | Montserrat (variable, in `public/`) |
| Tests | Vitest via `ng test` |
| SSR | `@angular/ssr` — entry `src/server.ts`, serve with `npm run serve:ssr:angular_memory` |

## Commands

```bash
npm start          # ng serve — http://localhost:4200
npm run build      # production build → dist/angular_memory/
npm test           # unit tests (Vitest)
```

## Layout

```
src/
  main.ts                 # browser bootstrap
  main.server.ts          # server bootstrap
  server.ts               # Express SSR host
  styles.css              # global Tailwind + base reset
  app/
    app.ts                # root component
    app.config.ts         # providers (router, hydration)
    app.routes.ts         # routes (currently empty)
    components/           # feature / shared UI components
```

- Component selector prefix: `app` (see `angular.json`).
- New UI: `src/app/components/<name>/` with co-located `.ts`, `.html`, and optional styles.
- Prefer **standalone** components (`imports: [...]` in `@Component`), not NgModules.

## Naming conventions

Apply these rules to **all** TypeScript/JavaScript in this repo.

### Constants — `SCREAMING_SNAKE_CASE`

Use for values that are fixed at module scope and never reassigned.

```typescript
const MAX_PAIRS = 8;
const FLIP_DELAY_MS = 600;
```

### Variables and functions — `camelCase`

Parameters, locals, methods, plain functions, signal names, and non-constant bindings.

```typescript
let matchedPairs = 0;
const cards = signal<Card[]>([]);

function shuffleDeck(deck: Card[]): Card[] { ... }

flipCard(index: number): void { ... }
```

### Classes, constructors, types, enums — `PascalCase`

Components, services, models, type aliases, and enums.

```typescript
export type ContainerSize = 'sm' | 'md' | 'lg';

@Component({ ... })
export class Container { ... }

export class GameState { ... }
```

### Quick reference

| Kind | Style | Example |
|------|--------|---------|
| Constant | `SCREAMING_SNAKE_CASE` | `DEFAULT_GRID_SIZE` |
| Variable / function | `camelCase` | `isFlipped`, `resetGame()` |
| Class / type / enum | `PascalCase` | `MemoryCard`, `GamePhase` |

### Angular-specific (keep framework conventions)

These stay as Angular expects; do **not** force the table above onto them.

| Item | Convention | Example |
|------|------------|---------|
| Component selector | kebab-case + `app-` | `app-container` |
| Template inputs | camelCase in TS | `size = input<ContainerSize>('xl')` |
| Files | kebab-case folder/file | `components/container/container.ts` |
| CSS classes | Tailwind utilities | `max-w-screen-xl`, `px-4` |

## Code style

- **TypeScript**: `strict` mode enabled; satisfy strict templates and injection checks.
- **Formatting**: Prettier — single quotes, print width 100. Run/format before committing if the project uses format-on-save.
- **Components**: Use `input()` / `signal()` / `computed()` from `@angular/core` where state is needed.
- **Templates**: Keep logic minimal; prefer class methods and signals over heavy template expressions.
- **Styles**: Global rules in `src/styles.css`; component-scoped styles only when necessary. Use Tailwind utilities in templates first.
- **Scope**: Smallest change that solves the task; match existing patterns in nearby files.

## Patterns in use

- **Container** (`app-container`): responsive max-width wrapper with `size` input (`sm` | `md` | `lg` | `xl` | `2xl` | `full`).
- **Routing**: `routes` in `app.routes.ts` — add game routes there when implementing screens.
- **Hydration**: client hydration with event replay is configured in `app.config.ts`.

## Do not

- Commit secrets or API keys.
- Edit `dist/`, `.angular/cache/`, or `node_modules/`.
- Introduce NgModules unless there is a strong reason.
- Rename symbols across the codebase for style-only drive-by refactors.
- Add tests unless they cover real behavior or the user asks for them.

## When implementing the memory game

1. Model cards, deck, flip/match state, and win condition in dedicated types/services under `src/app/`.
2. Reuse `app-container` for page layout.
3. Follow the naming table above for game logic (`FLIP_DELAY_MS`, `flipCard()`, `MemoryBoard`).
4. Keep flip animations and delays configurable via constants at the top of the relevant module.
