# ABC Lines - Replit Project

## Overview
A marketing/landing page website for ABC Lines, a trucking company based in Woodridge, IL. The site is built with React, TypeScript, Vite, and Tailwind CSS with shadcn/ui components.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v3, shadcn/ui component library
- **Routing**: React Router DOM v6
- **Forms**: React Hook Form + Zod validation
- **State/Data**: TanStack Query
- **UI Components**: Radix UI primitives via shadcn/ui

## Project Structure
- `src/pages/` - Page components (Index, NotFound, PrivacyPolicy, TermsOfService)
- `src/components/` - Reusable UI components (Hero, CTA, FAQ, Testimonials, Forms, etc.)
- `src/hooks/` - Custom React hooks
- `src/lib/` - Utility functions
- `src/assets/` - Static images

## Running the App
The app runs as a pure frontend (no backend server). Start with:
```
npm run dev
```
Runs on port 5000.

## Key Configuration
- `vite.config.ts` - Vite config with host `0.0.0.0` and port `5000` for Replit compatibility
- `tailwind.config.ts` - Custom design tokens (dark theme with red accent)
- `components.json` - shadcn/ui configuration

## Migration Notes (Lovable → Replit)
- Removed `lovable-tagger` plugin from `vite.config.ts`
- Updated server host to `0.0.0.0` and port to `5000`
- Fixed CSS `@import` order (moved Google Fonts import before Tailwind directives)
- `allowedHosts: true` set for Replit proxy compatibility
