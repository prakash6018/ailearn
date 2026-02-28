# AI Journey — From Beginner to Production AI Engineer

An interactive, fully static web application for learning AI/ML concepts from absolute beginner to production-level system design. Built with Next.js, TypeScript, Tailwind CSS, ShadCN UI, TensorFlow.js, Recharts, and Mermaid.js.

**No backend. No database. No APIs. Runs entirely in your browser.**

## Features

- **10 Learning Modules**: Beginner, ML, Deep Learning, NLP, Computer Vision, Recommendations, LLMs, Data Engineering, MLOps, Production AI
- **Interactive Demos**: Linear Regression with TensorFlow.js (more coming)
- **Production AI Simulator**: Configure problem type, dataset size, and deployment style to generate architecture diagrams
- **Progress Tracking**: localStorage-based completion tracking and quiz scores
- **Dark/Light Mode**: System-aware theme toggle
- **Fully Static**: Deploys to any static hosting (Vercel, Netlify, GitHub Pages)

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 16 | Static site generation (App Router, `output: 'export'`) |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| ShadCN UI | Component library |
| TensorFlow.js | In-browser ML demos |
| Recharts | Charts and data visualization |
| Mermaid.js | Architecture diagrams |
| next-themes | Dark/light mode |
| localStorage | Progress persistence |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for static export
npm run build

# Preview the static build
npx serve out
```

## Deployment

### Vercel

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Framework will be auto-detected as Next.js
4. Build command: `npm run build`
5. Output directory: `out`

### Netlify

1. Push to GitHub
2. Import project on [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `out`

### Any Static Host

```bash
npm run build
# Upload the `out/` directory to your hosting provider
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard
│   ├── modules/           # Module and topic pages
│   ├── demos/             # Interactive demo pages
│   └── simulation/        # Production AI simulator
├── components/
│   ├── ui/                # ShadCN UI components
│   ├── layout/            # Header, footer, nav
│   ├── dashboard/         # Dashboard components
│   ├── topic/             # Topic section components
│   ├── demos/             # Demo components (TF.js)
│   ├── simulation/        # Simulation components
│   ├── charts/            # Recharts wrappers
│   └── shared/            # Mermaid renderer, code block
├── data/                  # Module definitions, topic content
├── hooks/                 # localStorage, progress, quiz hooks
├── lib/                   # Utilities
├── providers/             # Theme and progress providers
└── types/                 # TypeScript type definitions
```

## Current Status (MVP)

- [x] Dashboard with progress tracking
- [x] Beginner module (Python Basics + Statistics for ML)
- [x] All 8 topic section types (explanation, example, diagram, code, exercise, quiz, use case, completion)
- [x] Linear Regression interactive demo (TensorFlow.js)
- [x] Demo gallery
- [x] Production AI Simulation mode
- [x] Dark/light mode
- [x] Static export verified
- [ ] Remaining 9 modules (content)
- [ ] 8 more interactive demos

## License

MIT
