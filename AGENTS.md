# AGENTS.md

Guidance for autonomous coding agents in `giwastore-next`.

## 1) Stack and Scope
- Next.js `16.1.6` (App Router)
- TypeScript (`strict: true`)
- UI: Mantine + Tabler Icons + Tailwind CSS v4
- Auth: NextAuth (Credentials provider)
- Data: PostgreSQL + Drizzle ORM
- Validation: Zod
- Package manager: `pnpm`

## 2) Repository Facts
- This repo is effectively single-package (root `package.json` only).
- `pnpm-workspace.yaml` exists but no additional workspace packages were found.
- Source root is `src/`; import alias is `@/* -> src/*`.
- No existing `AGENTS.md` was present before this file.
- No Cursor/Copilot instruction files were found (see section 12).

## 3) Build / Lint / Dev / DB Commands
Run all commands from repo root: `/mnt/data/Project/giwastore-next`.

### Core commands
- Install dependencies: `pnpm install`
- Development server: `pnpm dev`
- Production build: `pnpm build`
- Start production server: `pnpm start`
- Lint: `pnpm lint`

### DB and migration commands
- Start Docker DB: `pnpm db:up`
- Stop Docker DB: `pnpm db:down`
- Generate migration files: `pnpm db:generate`
- Apply migrations: `pnpm db:migrate`
- Push schema directly: `pnpm db:push`
- Open Drizzle Studio: `pnpm db:studio`

## 4) Test Status and Single-Test Commands
Current state of this repository:
- No `test` script in `package.json`
- No Jest/Vitest/Playwright/Cypress config detected
- No test files detected

Current quality gate commands:
- `pnpm lint`
- `pnpm build`
- Optional direct type check: `pnpm tsc --noEmit`

### Single-test command patterns (for future test setup)
Use these once a framework is added:
- Vitest single file: `pnpm vitest run path/to/file.test.ts`
- Vitest by title: `pnpm vitest run -t "test name"`
- Vitest by line: `pnpm vitest run path/to/file.test.ts:10`
- Jest single file: `pnpm jest path/to/file.test.ts`
- Jest by title: `pnpm jest -t "test name"`
- Playwright single spec: `pnpm playwright test tests/example.spec.ts`
- Playwright by title: `pnpm playwright test -g "test name"`

If you run tests through scripts, pass args safely with `--`:
- npm: `npm run test -- <args>`
- pnpm: `pnpm test -- <args>` (recommended for consistency)

## 5) Code Organization (Observed)
- `src/app/` - pages, layout, global CSS, API routes
- `src/app/api/auth/[...nextauth]/route.ts` - auth route handler
- `src/components/` - reusable UI/provider components
- `src/lib/auth.ts` - NextAuth options
- `src/lib/db/index.ts` and `src/lib/db/schema.ts` - DB client/schema
- `src/lib/validations/` - Zod schemas
- `src/types/` - module augmentation and shared declaration files

## 6) Style and Formatting Conventions
Observed style in codebase:
- Double quotes
- Semicolons
- 2-space indentation
- Trailing commas in multiline literals

General editing expectations:
- Keep formatting consistent with neighboring code.
- Do not introduce formatting-only diffs unless requested.
- Prefer small, targeted edits over broad rewrites.

## 7) Imports and Modules
- Prefer type-only imports where possible.
  - Example: `import type { Metadata } from "next";`
- Prefer local alias imports (`@/...`) over long relative paths.
- Typical import order:
  1) framework/library imports
  2) style imports
  3) local alias imports
  4) relative imports
- Keep exports explicit; use named exports for reusable modules.
- In route handlers, use Next-style method exports:
  - `export { handler as GET, handler as POST };`

## 8) TypeScript, Naming, and Validation
- Respect strict typing; do not weaken `tsconfig`.
- Use Zod for runtime validation and infer types from schemas.
- Keep env parsing centralized in `src/env.ts`.
- Use module augmentation in `src/types/*.d.ts` for third-party type extension.

Naming patterns observed:
- Components/types: `PascalCase`
- Variables/functions/schema instances: `camelCase`
- Drizzle table constants: lowercase plural (`products`, `productVariants`)
- SQL column names in schema: snake_case strings

## 9) Error Handling Patterns
- Validate untrusted input at boundaries (auth/env/forms/API payloads).
- Prefer guard clauses and early returns.
- For expected auth failures, return `null` (do not throw).
- Avoid silent failure paths; preserve clear control flow.

## 10) Framework-Specific Patterns in This Repo
- Explicit `'use client';` in client components.
- Providers are composed in `src/components/app-providers.tsx` and used in root layout.
- DB client uses `globalThis` cache pattern for non-production hot reload stability.
- NextAuth session is extended via declaration merging in `src/types/next-auth.d.ts`.

## 11) Agent Verification Checklist
Before coding:
- Identify target module and read adjacent files for style alignment.
- Confirm whether change affects auth, env validation, or DB schema.

After coding:
- Run `pnpm lint`
- Run `pnpm build`
- If tests are added, run the smallest relevant scope first (single file/title)
- Update this file if conventions or commands change

## 12) Cursor and Copilot Rules
Checked and not found in this repository:
- `.cursor/rules/`
- `.cursorrules`
- `.github/copilot-instructions.md`

If those files are introduced later, treat them as authoritative and merge their rules into this AGENTS document.

## 13) Quick Agent Do/Don't
- Do keep changes minimal, local, and reversible.
- Do follow existing patterns before introducing new abstractions.
- Do validate user-facing inputs with Zod at boundaries.
- Do run `pnpm lint` and `pnpm build` before finishing substantial changes.
- Don't change toolchain/config defaults unless task explicitly requires it.
- Don't bypass types with suppression comments or broad casts.
- Don't introduce new dependencies without clear necessity.

Note: This repo includes `opencode.jsonc` with a Next DevTools MCP server command.
Use that integration when runtime diagnostics are needed during local development.
