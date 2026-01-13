# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.1.1 application using the App Router architecture, bootstrapped with `create-next-app`. The project uses TypeScript, React 19, and Tailwind CSS v4.

## Development Commands

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Architecture

### Next.js App Router
- Uses the modern App Router (not Pages Router)
- Routes are defined by the directory structure in `app/`
- `app/layout.tsx` - Root layout with font configuration (Geist Sans and Geist Mono)
- `app/page.tsx` - Home page component
- `app/globals.css` - Global styles with Tailwind CSS

### TypeScript Configuration
- Path alias: `@/*` maps to the project root
- Target: ES2017
- JSX: react-jsx (React 17+ transform)
- Strict mode enabled

### Styling
- Tailwind CSS v4 with PostCSS
- Dark mode support configured
- Custom fonts: Geist (sans) and Geist Mono via next/font/google

### ESLint
- Uses eslint-config-next with TypeScript support
- Configured via `eslint.config.mjs` using the new ESLint flat config format
