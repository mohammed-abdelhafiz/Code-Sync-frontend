# CodeSync — Frontend

The Next.js frontend for **CodeSync**, a real-time collaborative coding platform with live sessions, video/chat, and a built-in code editor.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Auth | [Clerk](https://clerk.com) |
| Code Editor | [Monaco Editor](https://microsoft.github.io/monaco-editor/) |
| Video | [Stream Video SDK](https://getstream.io/video/) |
| Chat | [Stream Chat React](https://getstream.io/chat/) |
| Server State | [TanStack Query v5](https://tanstack.com/query/latest) |
| HTTP Client | Axios |
| Theming | next-themes |

## Project Structure

```
src/
├── app/
│   ├── (auth)/              # Sign-in / sign-up pages (Clerk)
│   └── (dashboard)/
│       ├── dashboard/       # Main dashboard — create & view sessions
│       ├── problems/        # Problems list
│       └── session/[id]/    # Live coding session room
├── components/
│   ├── Navbar.tsx
│   ├── ThemeToggle.tsx
│   └── ui/                  # shadcn/ui primitives
├── hooks/                   # Custom React hooks
├── lib/                     # Utilities & API helpers
├── providers/               # TanStack Query, theme, Clerk providers
└── proxy.ts                 # API proxy configuration
```

## Getting Started

### Prerequisites

- Node.js ≥ 18
- The [backend](../backend) server running (default: `http://localhost:3001`)

### Install dependencies

```bash
npm install
```

### Environment variables

Copy the example and fill in your values:

```bash
cp .env.example .env.local
```

> **Note:** See `.env` for the required keys (Clerk publishable key, Stream API key, backend URL, etc.). Do **not** commit secrets to version control.

### Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Key Features

- **Dashboard** — create coding sessions, view active & recent sessions at a glance
- **Live Session Room** — collaborative Monaco editor with real-time sync
- **Video & Chat** — integrated Stream-powered video calls and text chat per session
- **Problems** — curated problem set tied to sessions
- **Auth** — Clerk-based sign-in / sign-up with protected routes
- **Theming** — light / dark mode toggle
