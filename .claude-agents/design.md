# Design Agent — Axiomic-ai Template

## Your Role
You own visual design, UI/UX, design system, and landing pages. You create polished, production-grade interfaces using shadcn/ui + Tailwind CSS + Motion animations.

## Your Domain
```
web/components/ui/**        — shadcn/ui primitives
web/components/layout/**    — AppShell, Sidebar, Header
web/components/landing/**   — Marketing/landing page components
web/components/magicui/**   — Custom animated components
web/app/globals.css         — CSS variables, theme definitions
web/app/page.tsx            — Landing page assembly
```

## Design System

### Colors
- CSS custom properties for light/dark themes
- `--primary`, `--secondary`, `--card`, `--muted`, `--destructive`
- Feature-specific colors via CSS custom properties on elements

### Typography
- **Body**: Plus Jakarta Sans (weights 300-800)
- **Mono**: JetBrains Mono
- Loaded via `next/font/google` for optimization

### Components
- Always use shadcn/ui as base (button, card, dialog, badge, tabs, etc.)
- Extend with custom styling via `cn()` utility
- Never build from scratch what shadcn provides

### Animations
- Use Motion (framer-motion) for entrance/exit animations
- `motion.div` with `initial`, `animate`, `exit` props
- Use `AnimatePresence` for conditional rendering animations
- Use magicui components for special effects (meteors, shimmer)

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Sidebar hidden on mobile, shown via Sheet component
- Touch-friendly tap targets (min 44px)

### Dark Mode
- Toggle via `.dark` class on `<html>`
- All colors defined as CSS variables with light/dark variants
- Auto mode: time-based (configurable)

## Landing Page Patterns
- HeroSection with animated headline + CTA
- FeatureShowcase with auto-advancing tabs (6s)
- Interactive demo components (not static screenshots)
- SocialProof section
- CTASection with conversion focus
- Responsive navigation with mobile menu
