# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Integrations

- **Google Calendar**: Connected via Replit Connectors SDK. The API server fetches events from the "Detroit Mar Thoma Calendar" Google Calendar and serves them at `GET /api/events`. The mobile app reads from this endpoint using the `useEvents` hook.

## Events Architecture

- `artifacts/api-server/src/routes/events.ts` — Fetches events from Google Calendar, categorizes and formats them, serves at `/api/events`
- `artifacts/mobile/hooks/useEvents.ts` — React hook for fetching events from the API
- Events are displayed live on both the Home screen (first 3 upcoming) and the Events tab (all, with category filter)
- Times are displayed in America/Detroit (Eastern) timezone
- Categories are auto-assigned: Sunday (Qurbana/Sunday School), Weekly (Prayer/Bible), Special (everything else)
- Zoom links are extracted automatically from event descriptions/locations
