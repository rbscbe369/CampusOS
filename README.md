# CampusOS

CampusOS is an enterprise-grade Campus Operating System serving thousands of institutions worldwide. This monorepo contains the complete platform including web applications, mobile applications, and backend microservices.

## Project Vision
To provide a unified, highly configurable, multi-tenant operating system for schools, colleges, universities, and training institutes.

## Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: NestJS, Prisma ORM, PostgreSQL, Redis, BullMQ
- **Mobile**: React Native (Expo)
- **Monorepo**: pnpm Workspaces, Turborepo

## Folder Structure
- `apps/`: User-facing applications (`web`, `admin`, `mobile`)
- `services/`: Backend microservices (e.g., `auth`, `institution`, `timetable`)
- `packages/`: Shared packages (`ui`, `database`, `shared`, `types`, `config`, `utils`)
- `docs/`: Project documentation
- `scripts/`: Utility scripts
- `docker/`: Docker Compose configurations
- `.github/`: CI/CD Workflows

## Installation
```bash
# Install dependencies
pnpm install
```

## Development Commands
```bash
# Start all apps and services
pnpm dev

# Build all apps and services
pnpm build

# Run linter
pnpm lint

# Run type checker
pnpm type-check

# Format code
pnpm format
```

## Deployment Commands
Deployments are handled via GitHub actions and Docker.
```bash
# Start production environment locally
docker-compose -f docker/docker-compose.yml up -d
```
