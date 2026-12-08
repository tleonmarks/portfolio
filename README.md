# Professional Portfolio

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
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode
- [Lucide](https://lucide.dev/) icons

## Features

- Responsive layout for desktop, tablet and mobile
- Light and dark theme with system preference support
- Featured projects with Power BI dashboard previews
- Accessible markup (labels, focus states, semantic sections)
- Automatic deployments and preview URLs for every branch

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
  app/            Pages, layout and global styles
  components/
    theme/        Theme provider and toggle
    ui/           shadcn/ui components
public/
  cv.pdf          Downloadable CV
  projects/       Dashboard screenshots
```

## Deployment

The site is hosted on [Vercel](https://vercel.com/) and connected to this repository.

- Every push to `main` deploys to production.
- Every branch and pull request gets its own preview URL.

To deploy your own copy:

1. Sign in at https://vercel.com with GitHub.
2. Click **Add New → Project** and import this repository.
3. Keep the default settings (Vercel detects Next.js) and click **Deploy**.

## Dashboards

Power BI reports are published from Power BI Service and embedded in the project pages. Source files (`.prix`, data models and documentation) are kept in this repository under `projects/`.

## Contact

- Email: tleonmarks@gmail.com
- LinkedIn: https://www.linkedin.com/in/tleon
- GitHub: https://github.com/tleonmarks
- CV: [Download PDF](public/cv.pdf)

## License

MIT, see [LICENSE](LICENSE).