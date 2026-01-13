# HookHub - MVP Specification

## Overview
HookHub is a web application for discovering and browsing open-source Claude Code hooks. Claude Code hooks are user-defined shell commands that execute at various lifecycle points in Claude Code, providing deterministic control over its behavior.

## MVP Scope
**In Scope:**
- Display hooks in a grid view on the main page
- Each hook card shows: name, category, description, author, and link to GitHub repo
- Static data source (JSON file with hook entries)
- Dark mode only theme

**Out of Scope (Future):**
- User authentication
- Hook submission/editing
- Search and filtering
- Ratings/reviews
- API backend
- Light mode / theme toggle

---

## Data Model

```typescript
interface Hook {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
  author: string;
}

type HookCategory =
  | "formatting"      // Auto-format code (prettier, gofmt, etc.)
  | "testing"         // Run tests on file changes
  | "validation"      // Type-checking, linting
  | "notifications"   // Alert when Claude needs input
  | "logging"         // Track commands for compliance/debugging
  | "security"        // Block sensitive file modifications
  | "workflow"        // Custom automation and pipelines
  | "observability"   // Monitoring and dashboards
  | "other";
```

---

## Pages

### Main Page (`/`)
- **Header:** Logo + "HookHub" title
- **Hero Section:** Brief tagline explaining what Claude hooks are
- **Grid Section:** Responsive grid of hook cards (3 columns desktop, 2 tablet, 1 mobile)

---

## Components

### HookCard
Displays a single hook in the grid.

**Content:**
- Category badge (color-coded)
- Hook name (bold)
- Author name (subtle text, e.g., "by @disler")
- Description (2-3 lines, truncated with ellipsis)
- "View Repo" button/link → opens GitHub in new tab

**Styling (Dark Mode):**
- Dark background (`bg-zinc-900`)
- Light text (`text-zinc-100`)
- Subtle border (`border-zinc-800`)
- Accent colors for category badges
- Hover state with slight brightness increase

**Accessibility:**
- Focusable card with keyboard navigation
- aria-labels on interactive elements
- Semantic HTML structure

---

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** TailwindCSS v4
- **Data:** Static JSON file (`/data/hooks.json`)
- **Deployment:** Vercel (recommended)

---

## File Structure
```
hookhub/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── HookCard.tsx
│   └── HookGrid.tsx
├── data/
│   └── hooks.json
├── types/
│   └── index.ts
└── spec/
    └── CLAUDE.md
```

---

## Category Color Mapping
```typescript
const categoryColors: Record<HookCategory, string> = {
  formatting: "bg-blue-600",
  testing: "bg-green-600",
  validation: "bg-yellow-600",
  notifications: "bg-purple-600",
  logging: "bg-orange-600",
  security: "bg-red-600",
  workflow: "bg-cyan-600",
  observability: "bg-pink-600",
  other: "bg-zinc-600",
};
```

---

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

---

## Verification Checklist
- [ ] Run `npm run dev` and verify page loads
- [ ] Verify all sample hooks display in grid
- [ ] Test responsive layout (resize browser)
- [ ] Test keyboard navigation on cards
- [ ] Verify repo links open in new tab
- [ ] Run `npm run build` to ensure no build errors

---

## Sources
- [Claude Code Hooks Guide](https://code.claude.com/docs/en/hooks-guide)
- [claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery)
- [claude-hooks](https://github.com/johnlindquist/claude-hooks)
- [claudekit](https://github.com/carlrannaberg/claudekit)
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
