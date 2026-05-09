# Architecture Overview

## Frontend

- Next.js App Router
- React state management
- Tailwind CSS UI

## Business Logic

Audit recommendation engine implemented in:

app/lib/auditEngine.ts

## AI Summary Engine

Implemented in:

app/lib/generateSummary.ts

## Persistence Layer

Uses browser localStorage for:
- form persistence
- report persistence

## Deployment

- GitHub
- Vercel CI/CD deployment pipeline