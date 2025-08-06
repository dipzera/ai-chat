# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the production application
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Project Architecture

This is a Next.js 15 chat application with the following structure:

### Core Technologies
- **Next.js 15** with App Router
- **React 19** with TypeScript
- **Tailwind CSS 4** for styling
- **@t3-oss/env-nextjs** for environment variable validation with Zod
- **Turbopack** for fast development builds

### Directory Structure
```
src/
├── app/                 # Next.js App Router pages
│   ├── page.tsx        # Root page (redirects to /chat)
│   ├── chat/           # Chat route
│   │   └── page.tsx    # Chat page component
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Global styles
├── features/           # Feature-based code organization
│   └── chat/          # Chat feature module
│       └── index.tsx  # Chat component (currently empty)
└── env.ts             # Environment configuration with Zod validation
```

### Key Patterns

- **Feature-based organization**: Components are organized by feature in `src/features/`
- **Absolute imports**: Uses `@/` path alias for src directory imports
- **Environment validation**: Uses @t3-oss/env-nextjs with Zod for type-safe environment variables
- **Route structure**: Root redirects to `/chat`, main functionality expected in chat route

### Environment Configuration

The project uses `src/env.ts` for environment variable validation:
- `OPENAI_API_KEY` - Required string for OpenAI integration

### Current State

The application appears to be in early development:
- Root page redirects to `/chat`
- Chat page renders a Chat component from features
- Chat component exists but is currently empty (needs implementation)
- OpenAI integration is configured but not yet implemented