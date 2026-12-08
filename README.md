# Professional Portfolio

A personal portfolio showcasing business intelligence, data analytics and software development work.

**Live site:** https://tleonmarks.github.io/portfolio/

## Platforms

| Component | Platform |
| --- | --- |
| Portfolio website | GitHub Pages |
| Interactive dashboards | Power BI |
| Project source files | GitHub |
| Professional profile | LinkedIn |
| CV | PDF |
| Contact | Professional email |

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router, static export)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode
- [Lucide](https://lucide.dev/) icons

## Features

- Responsive layout for desktop, tablet and mobile
- Light and dark theme with system preference support
- Featured projects with Power BI dashboard previews
- Accessible markup (labels, focus states, semantic sections)
- Static export, so it is fast and free to host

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
| `npm run build` | Create the static export in `out/` |

## Project Structure

```
src/
  app/            Pages, layout and global styles
  components/
    theme/        Theme provider and toggle
    ui/           shadcn/ui components
public/
  cv.pdf          Downloadable CV
  projects/       Dashboard screenshots
```

## Deployment

The site is deployed to GitHub Pages with GitHub Actions on every push to `main`.

1. In the repository, go to **Settings → Pages**.
2. Under **Source**, select **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

The site is served from the `/portfolio` path, which is set as `basePath` in `next.config.ts`.

## Dashboards

Power BI reports are published from Power BI Service and embedded in the project pages. Source files (`.pbix`, data models and documentation) are kept in this repository under `projects/`.

## Contact

- Email: tleonmarks@gmail.com.com
- LinkedIn: https://www.linkedin.com/in/tleon
- GitHub: https://github.com/tleonmarks
- CV: [Download PDF](public/cv.pdf)

## License

MIT, see [LICENSE](LICENSE).