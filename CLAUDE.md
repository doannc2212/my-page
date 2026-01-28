# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website and blog built with Astro, featuring a portfolio page and MDX-powered blog. Uses TypeScript in strict mode and Bun as the primary package manager.

## Development Commands

- `bun run dev` - Start development server (localhost:4321)
- `bun run build` - Build for production (outputs to `./dist/`)
- `bun run preview` - Preview production build locally

## Tech Stack

- **Framework**: Astro with MDX integration
- **Styling**: Tailwind CSS v3 with typography plugin
- **Content**: MDX files in `src/content/blog/`

## Architecture

**File-based routing** (`src/pages/`):
- `index.astro` → `/` (homepage)
- `portfolio.astro` → `/portfolio`
- `blog/index.astro` → `/blog` (blog listing)
- `blog/[...slug].astro` → `/blog/:slug` (individual posts)

**Content collections** (`src/content/`):
- Blog posts are MDX files in `src/content/blog/`
- Schema defined in `src/content/config.ts`
- Frontmatter: `title`, `description`, `pubDate`, `tags[]`

**Layouts** (`src/layouts/`):
- `BaseLayout.astro` - Main layout with header, navigation, and footer

## Adding Blog Posts

Create a new `.mdx` file in `src/content/blog/` with frontmatter:

```mdx
---
title: 'Post Title'
description: 'Brief description'
pubDate: 2025-01-20
tags: ['tag1', 'tag2']
---

Content here...
```

## TypeScript

Strict mode enabled (`astro/tsconfigs/strict`). Type definitions auto-generated in `.astro/types.d.ts`.
