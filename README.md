# Tinashe Leon | Professional Portfolio

A personal portfolio showcasing business intelligence, data analytics and software development work.

**Live site:** https://YOUR-PROJECT.vercel.app

## Platforms

| Component | Platform |
| --- | --- |
| Portfolio website | Vercel |
| Interactive dashboards | Power BI |
| Project source files | GitHub |
| Professional profile | LinkedIn |
| CV | PDF |
| Contact | Professional email |

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [shadcn/ui](https://ui.shadcn.com/)
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode
- [Lucide](https://lucide.dev/) icons

## Features

- Responsive layout with a mobile navigation menu
- Light and dark theme with system preference support
- About, expertise and featured project sections
- Downloadable CV and direct email contact
- Accessible markup (labels, focus states, semantic sections)
- Automatic deployments and preview URLs on Vercel

## Getting Started

Requirements: Node.js 20 or later.

```bash
git clone https://github.com/tleonmarks/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build locally |

## Project Structure

```
src/
  app/              Pages, layout, global styles, robots and sitemap
  components/
    layout/         Mobile navigation
    sections/       About, projects, hero visual
    theme/          Theme provider and toggle
    ui/             shadcn/ui components
  data/             Project data
  lib/              Utilities
public/
  Tinashe_Leon_Makarabgwa.pdf   CV
  projects/                     Dashboard screenshots
```

## Deployment

Hosted on [Vercel](https://vercel.com/) and connected to this repository.

- Every push to `main` deploys to production.
- Every branch and pull request gets a preview URL.

## Contact

- Email: tleonmarks@gmail.com
- LinkedIn: https://www.linkedin.com/in/YOUR-PROFILE
- GitHub: https://github.com/tleonmarks