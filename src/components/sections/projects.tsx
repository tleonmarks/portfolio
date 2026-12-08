import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="container-main section-spacing">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
        Selected work
      </p>

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Featured projects
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
        Practical solutions across business intelligence, software development
        and database management.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <Card
              key={project.number}
              className="overflow-hidden pt-0 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/50"
            >
              <div className="relative aspect-video w-full border-b border-border bg-(--surface-secondary)">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                    <Icon className="size-10" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-widest">
                      Screenshot coming soon
                    </span>
                  </div>
                )}
              </div>

              <CardHeader>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  PROJECT {project.number}
                </p>
                <CardTitle className="mt-3 text-xl font-bold tracking-tight">
                  {project.title}
                </CardTitle>
                <CardDescription className="mt-1 leading-7">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex flex-col items-start gap-4 border-t border-border pt-5">
                <p className="text-xs font-medium text-muted-foreground">
                  {project.technology}
                </p>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="flex flex-wrap gap-2">
                    {project.liveUrl && (
                      <Button asChild size="sm" className="rounded-lg">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View dashboard
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </Button>
                    )}
                    {project.repoUrl && (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="rounded-lg"
                      >
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Code2 aria-hidden="true" />
                          Source code
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}