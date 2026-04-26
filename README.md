# ShiftLoom Landing

A marketing landing page for ShiftLoom, built with Next.js 15, React 18, TypeScript, and Tailwind CSS. UI components are provided by shadcn/ui (Radix UI primitives).

---

## Prerequisites

### Node.js

If you don't have Node.js installed, install it before proceeding.

**Option 1 — nvm (recommended, any OS)**

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Restart your terminal, then install Node.js LTS
nvm install --lts
nvm use --lts
```

**Option 2 — Official installer**

Download and run the LTS installer from [nodejs.org](https://nodejs.org). This includes `npm`.

**Verify the installation**

```bash
node -v   # should print v20.x or later
npm -v    # should print 10.x or later
```

---

## Getting started

```bash
# 1. Clone the repository
git clone <repo-url>
cd shiftloom-landing

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server with Turbopack hot-reload |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests once (Vitest) |
| `npm run test:watch` | Run tests in watch mode |

---

## Project structure

```
shiftloom-landing/
├── public/                        # Static assets
│   ├── favicon.ico
│   ├── shiftloom-logo.svg
│   ├── shiftloom-logo-dark.svg
│   ├── DemoScreen.png
│   ├── placeholder.svg
│   └── robots.txt
│
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx             # Root layout (fonts, providers)
│   │   ├── page.tsx               # Home page (/)
│   │   ├── not-found.tsx          # 404 page
│   │   ├── globals.css            # Global styles
│   │   └── contact/
│   │       └── page.tsx           # Contact page (/contact)
│   │
│   ├── components/
│   │   ├── Providers.tsx          # App-level context providers
│   │   ├── landing/               # Page-specific sections
│   │   │   ├── Header.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProblemSection.tsx
│   │   │   ├── MethodSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Logo.tsx
│   │   └── ui/                    # shadcn/ui component library
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── form.tsx
│   │       ├── input.tsx
│   │       └── ...                # (all other shadcn primitives)
│   │
│   ├── hooks/
│   │   └── use-mobile.tsx         # Responsive breakpoint hook
│   │
│   ├── lib/
│   │   └── utils.ts               # Utility helpers (cn, etc.)
│   │
│   ├── styles/
│   │   ├── tokens.css             # Design tokens (CSS variables)
│   │   ├── theme-cc.css           # Theme overrides
│   │   └── responsive.css         # Responsive utilities
│   │
│   ├── test/
│   │   └── setup.ts               # Vitest + Testing Library setup
│   │
│   └── types.d.ts                 # Global TypeScript declarations
│
├── components.json                # shadcn/ui configuration
├── eslint.config.js               # ESLint flat config
├── next.config.ts                 # Next.js configuration
├── postcss.config.js              # PostCSS configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
├── vitest.config.ts               # Vitest configuration
└── package.json
```

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| UI components | shadcn/ui + Radix UI |
| Forms | React Hook Form + Zod |
| Data fetching | TanStack Query |
| Testing | Vitest + Testing Library |
