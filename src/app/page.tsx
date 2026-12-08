import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const technologies = [
  "Power BI",
  "DAX",
  "Power Query",
  "SQL Server",
  "C#",
  "ASP.NET Core",
  "TypeScript",
  "Next.js",
];

const projects = [
  {
    number: "01",
    title: "Business Intelligence",
    description:
      "Interactive Power BI dashboards, data modelling and business performance reporting.",
    technology: "Power BI · DAX · Power Query",
  },
  {
    number: "02",
    title: "IT Asset Management",
    description:
      "An IT asset management application covering asset lifecycle, allocation and reporting.",
    technology: "C# · ASP.NET Core · SQL Server",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-(--border) bg-(--header) backdrop-blur-xl">
        <div className="container-main flex h-16 items-center justify-between">
          <Link href="/" aria-label="Home" className="text-lg font-bold tracking-tight">
            PORTFOLIO<span className="text-blue-600">.</span>
          </Link>

          <div className="flex items-center gap-3">
            <a href="#projects" className="hidden text-sm font-medium text-(--muted-foreground) hover:text-foreground sm:block">
              Projects
            </a>
            <a href="#expertise" className="hidden text-sm font-medium text-(--muted-foreground) hover:text-foreground sm:block">
              Expertise
            </a>
            <a href="#contact" className="hidden text-sm font-medium text-(--muted-foreground) hover:text-foreground sm:block">
              Contact
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="container-main flex min-h-[calc(100svh-4rem)] flex-col justify-center py-20">
        <div className="max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-4 py-2 text-xs font-semibold tracking-wide text-(--muted-foreground)">
            <span className="size-2 rounded-full bg-blue-500" />
            TECHNOLOGY & BUSINESS INTELLIGENCE
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            Software Development | Data Analytics | IT Systems
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Turning data and technology into{" "}
            <span className="text-blue-600 dark:text-blue-400">
              business value.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-(--muted-foreground) sm:text-lg">
            I develop software solutions, build business intelligence
            dashboards and work with data to support informed business
            decisions.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Explore my projects
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-(--border) bg-(--surface) px-6 py-3 text-sm font-semibold hover:bg-(--surface-secondary)"
            >
              Get in touch
            </Link>
          </div>

          <div className="mt-20 flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-(--muted-foreground)">
            <ArrowDown size={15} aria-hidden="true" />
            Explore portfolio
          </div>
        </div>
      </section>

      <section
        id="expertise"
        className="border-y border-(--border) bg-(--surface) py-16"
      >
        <div className="container-main">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-foreground)">
            Technologies & expertise
          </p>

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-(--border) bg-background px-4 py-2.5 text-sm font-medium"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="container-main section-spacing">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
          Selected work
        </p>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Featured projects
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-(--muted-foreground)">
          Practical solutions across business intelligence, software
          development and database management.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="surface group p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/50 sm:p-8"
            >
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                PROJECT {project.number}
              </p>

              <h3 className="mt-6 text-xl font-bold tracking-tight">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-(--muted-foreground)">
                {project.description}
              </p>

              <p className="mt-6 border-t border-(--border) pt-5 text-xs font-medium text-(--muted-foreground)">
                {project.technology}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-(--border) bg-(--surface) py-16"
      >
        <div className="container-main flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              Contact
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Let&apos;s connect.
            </h2>
            <p className="mt-2 text-sm text-(--muted-foreground)">
              Explore my work and professional background.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center rounded-xl border border-(--border) px-5 text-sm font-semibold hover:bg-(--muted)"
            >
              GitHub <span className="ml-2"><ArrowRight size={15} /></span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center rounded-xl border border-(--border) px-5 text-sm font-semibold hover:bg-(--muted)"
            >
              LinkedIn <span className="ml-2"><ArrowRight size={15} /></span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-(--border) py-6">
        <div className="container-main flex flex-col justify-between gap-2 text-xs text-(--muted-foreground) sm:flex-row">
          <p>Professional Technology Portfolio</p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  );
}