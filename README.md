# Axiomic-ai Template Repo

Organizational template for building full-stack web + mobile apps with AI. All child repos inherit from this repo and get the complete skill set, standards, and multi-agent orchestration.

## What's Included

### Claude Code Skills (`.claude/commands/`)

**Scaffolding** — Generate boilerplate following org standards:
| Command | Description |
|---------|-------------|
| `/scaffold-api-route` | New API route with auth, validation, caching |
| `/scaffold-feature` | Full feature: migration + API + page + store + hook + component |
| `/scaffold-migration` | Supabase migration with RLS policies |
| `/scaffold-ai-feature` | AI feature with Claude structured output + Zod schema |
| `/scaffold-component` | React component with shadcn/ui patterns |
| `/scaffold-landing` | Marketing landing page section |

**Setup** — Initialize infrastructure:
| Command | Description |
|---------|-------------|
| `/setup-project` | Full project initialization from template |
| `/setup-auth` | Supabase Auth + middleware + protected routes |
| `/setup-devops` | Docker + CI/CD + Vercel configuration |
| `/setup-testing` | Jest + Playwright setup |
| `/setup-realtime` | Supabase Realtime + event bus |
| `/setup-caching` | Upstash Redis caching layer |

**Workflows** — Run operational tasks:
| Command | Description |
|---------|-------------|
| `/run-qa` | QA cycle with Playwright browser testing |
| `/run-deploy` | Deploy to Vercel + verify production |

### Agent Contexts (`.claude-agents/`)

8 specialized agents for multi-agent orchestration:
- **orchestrator** — Engineering manager, delegates to team
- **backend** — API routes, database, auth, caching
- **frontend** — React components, state, UI
- **ai** — Prompts, schemas, Claude integration
- **design** — UI/UX, design system, landing pages
- **devops** — Docker, CI/CD, deployment
- **qa** — Testing, QA cycles, bug tracking
- **ios** / **android** — Native mobile apps

### Standards Docs (`docs/standards/`)

6 comprehensive development standards:
- Backend (API routes, Supabase, Redis, error handling)
- Frontend (React, Zustand, TanStack Query, shadcn/ui)
- AI (Claude SDK, prompts, schemas, cost optimization)
- DevOps (Docker, CI/CD, Vercel, monitoring)
- iOS (Swift/SwiftUI, MVVM, SwiftData)
- Android (Kotlin/Compose, Hilt, Room)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Web | Next.js (App Router) + React + TypeScript |
| Styling | Tailwind CSS 4 + shadcn/ui |
| State | Zustand (client) + TanStack Query (server) |
| Database | Supabase (PostgreSQL + Realtime + Auth) |
| Cache | Upstash Redis |
| AI | Claude via @anthropic-ai/sdk |
| Containers | Docker Compose |
| Deploy | Vercel + Supabase + Upstash |
| Testing | Jest + Playwright |

## Usage

### For a new project:
1. Create a new repo from this template
2. Run `/setup-project` to initialize
3. Use `/scaffold-*` commands to build features
4. Use `/run-qa` before each phase completion
5. Use `/run-deploy` to ship

### Inheritance:
Child repos inherit all skills, standards, and agent contexts. Override any file locally to customize for a specific project.
