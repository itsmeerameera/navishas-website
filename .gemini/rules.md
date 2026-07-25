# Project Guidelines & AGY AI Rules

## 1. Project Architecture & Stack
- **Framework**: Next.js (App Router) with TypeScript & React Server Components
- **Database**: PostgreSQL / Supabase
- **Styling**: Modern CSS / Tailwind CSS with curated color palette and micro-animations
- **API Pattern**: Next.js Server Actions & Route Handlers (`src/app/api/`)

## 2. Security & Environment Protection
- **Never expose secrets**: Keep all database connection strings, private API keys, and JWT secrets in `.env.local`.
- **Environment Template**: Maintain `.env.example` with dummy values for public reference.
- **Git Hygiene**: Never commit `.env`, `.env.local`, `*.pem`, `node_modules`, or build artifacts.

## 3. Coding & Quality Standards
- Use strict TypeScript types across all components and API handlers.
- Enforce clean separation of concerns:
  - `src/app`: Pages, layouts, and route handlers.
  - `src/components`: Reusable UI components.
  - `src/lib`: Database clients, utility functions, and helpers.
  - `src/types`: Shared TypeScript interfaces and schemas.
- Ensure error handling on all asynchronous data fetches and server actions.

## 4. Context & Memory Management
- Maintain key decisions in `.gemini/memory/` and log major architectural updates.
- Keep components modular to preserve clean context windows during agent editing.
