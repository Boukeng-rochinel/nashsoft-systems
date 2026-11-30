# Nashsoft Systems Architecture

## Frontend

React + TypeScript + Vite

## Styling

Tailwind CSS

## Animation

Framer Motion

## Routing

React Router

## Forms

React Hook Form + Zod

## UI Icons

Lucide React

## Architecture

Pages
↓
Feature Components
↓
Shared Components
↓
Data / Hooks / Utilities

## Design System

Flat and clean: no gradients, glass, blur or glow. Every colour is a solid
token defined in `src/index.css` (`@theme`); avoid hex values and `/opacity`
tints in components.

Colours:
- Brand blue `#087DFF` (accent, primary buttons) / hover `#0669D9`
- Brand tint on dark `#5AA9FF`
- Navy `#061426`, dark navy `#03101F`, navy surface `#081C31`
- Ink `#0B1220`, slate `#5B6B82` (secondary text on light)
- Mute `#A9B7CA` (secondary text on dark)
- Light `#F5F8FC`, mist `#EEF4FA`, line `#E3EAF3`, line on dark `#18304D`

Typography:
- Headings: Inter Tight (800/700), tight tracking
- Body: Inter
- Use the type-scale utilities only: `type-display` (home hero), `type-h1`
  (page heroes), `type-h2` (section titles), `type-h3` (sub-sections),
  `type-h4` (card titles), `type-lead` (intro paragraphs), `eyebrow`
  (uppercase labels). Body text uses `text-xs | text-sm | text-base | text-lg`.

Shape:
- Buttons, chips, inputs: `rounded-md`; cards and panels: `rounded-lg`;
  `rounded-full` only for round icons, avatars and dots.

## Theme Strategy

Dark sections are used for:
- Hero
- Technology
- Projects
- Major CTA
- Footer

Light sections are used for:
- Services
- Industries
- About
- Technology details
- Contact information

This creates visual rhythm rather than making the
entire website dark.