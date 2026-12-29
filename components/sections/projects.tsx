"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, Check, ExternalLink, Github, Layers, Target } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "@/constants/data";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Work"
          title="Research & engineering"
          description="What I tested, what happened, and where the code is. Some of these are null results."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-accent"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const accentColor =
    project.accent === "accent" ? "hsl(var(--accent) / 0.16)" : "hsl(var(--primary) / 0.16)";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard spotlightColor={accentColor} className="flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge variant={project.accent === "accent" ? "accent" : "default"}>
              {project.category}
            </Badge>
            <h3 className="mt-3 font-display text-xl font-bold sm:text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        {/* type of work + application */}
        <div className="mt-5 space-y-3">
          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-secondary/30 p-3">
            <Layers className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Built on: </span>
              {project.field}
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-secondary/30 p-3">
            <Target className="mt-0.5 size-4 shrink-0 text-accent" />
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Where it&apos;s used: </span>
              {project.application}
            </p>
          </div>
        </div>

        {/* metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-secondary/40 p-3 text-center"
              >
                <p className="font-display text-base font-bold text-gradient sm:text-lg">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* highlights */}
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* certificates */}
        {project.certificates && project.certificates.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-2.5">
            {project.certificates.map((cert) => (
              <a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cert flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 transition-colors hover:border-primary/40"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover/cert:bg-primary group-hover/cert:text-primary-foreground">
                  <Award className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{cert.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {cert.issuer} · {cert.date}
                    {cert.detail ? ` · ${cert.detail}` : ""}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary">
                  {cert.urlLabel ?? "View"}
                  <ExternalLink className="size-3.5" />
                </span>
              </a>
            ))}
          </div>
        )}

        {/* stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-card px-2 py-1 text-xs text-foreground/80"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* actions */}
        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 pt-1">
            {project.githubUrl && (
              <Button size="sm" variant="outline" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github />
                  GitHub
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button size="sm" variant="gradient" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  {project.liveLabel ?? "Live Demo"}
                  <ArrowUpRight />
                </a>
              </Button>
            )}
          </div>
        )}
      </SpotlightCard>
    </motion.div>
  );
}
