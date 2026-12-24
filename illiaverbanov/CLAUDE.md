# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repo Is

The personal website of **Illia Verbanov**: a single page with results, experience, Invaders and contact. The look is security print: engraved guilloche patterns, generated in code, on tinted paper. See `PRODUCT.md` for audience and voice, `DESIGN.md` for the visual system.

## Tech Stack

- **Vite 8** + **React 19** (with the React Compiler enabled via `babel-plugin-react-compiler`)
- **TypeScript 6**, **ESLint 10**, **Vitest**
- **neverthrow** for `Result`-based error handling (see `.claude/rules/error-handling.md`); nothing on the page can fail yet, so it is currently unused

No backend, no router, no state library.

## Layout

```
src/
  App.tsx          <- section order
  index.css        <- colour tokens, type, buttons
  data/            <- ALL page content: profile, results, positions
  lib/guilloche.ts <- pattern maths (pure, tested)
  components/      <- hero, results, experience, invaders, contact, shared
public/
  illia-verbanov-cv.pdf  <- replace this file to update the CV download
```

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build
npm run lint      # eslint .
npm run preview   # serve the production build locally
npm test          # vitest run
```

## Project Constraints

- **Voice:** an established professional with nothing to prove. Facts only; no pitching, wordplay or product mechanics.
- **Colours are tokens** in `src/index.css`. Never hardcode a colour in a component.
- **Fonts:** Bodoni Moda (display) and Public Sans (text). Don't add a third without an explicit ask.
- **Mobile-first.** Small-viewport layouts must work before a feature is considered finished.

## Rules

All rules live under `.claude/rules/`. Two are loaded eagerly because they apply to every edit; the others load on demand.

- `@.claude/rules/conventions.md` — file naming, ISO dates, no per-file strict-disable.
- `@.claude/rules/code-style.md` — guard clauses, explaining variables, Fowler's catalog, 200-line component cap, no `any`.

Load on demand:

- `src/components/**` or `src/hooks/**` → also read `frontend-architecture.md` (smart hook + dumb component split).
- Any code that can fail (fetch, storage, parse, async I/O) → also read `error-handling.md` (`neverthrow` is the default).

@.claude/rules/conventions.md
@.claude/rules/code-style.md
