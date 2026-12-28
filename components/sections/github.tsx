"use client";

import { motion } from "framer-motion";
import { GitFork, Github, Star } from "lucide-react";
import COMMIT_ACTIVITY from "@/constants/commit-activity.json";
import { GITHUB_STATS, REPOS } from "@/constants/data";
import { SITE } from "@/constants/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const DAYS = 7;
const activity: Record<string, number> = COMMIT_ACTIVITY.days;

// First day of the graph is a Sunday, so every column is one week.
const WEEKS = Array.from({ length: COMMIT_ACTIVITY.weeks }, (_, w) =>
  Array.from({ length: DAYS }, (_, d) => {
    const date = new Date(`${COMMIT_ACTIVITY.from}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + w * DAYS + d);
    const day = date.toISOString().slice(0, 10);
    return { day, commits: activity[day] ?? 0 };
  }).filter(({ day }) => day <= COMMIT_ACTIVITY.to)
);

function level(commits: number): number {
  if (commits > 15) return 4;
  if (commits > 7) return 3;
  if (commits > 2) return 2;
  return commits > 0 ? 1 : 0;
}

const levelClass = [
  "bg-secondary/60",
  "bg-primary/25",
  "bg-primary/45",
  "bg-primary/70",
  "bg-primary",
];

export function GitHubSection() {
  return (
    <section id="github" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Open Source"
          title="Building in public"
          description="A year of commits, and the six repositories I would open first."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Commit graph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold">Commit activity</h3>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Github className="size-4" />
                @{SITE.githubUsername}
              </a>
            </div>

            {/* rtl makes narrow screens open on the newest weeks */}
            <div className="no-scrollbar mt-5 overflow-x-auto [direction:rtl]">
              <div className="flex gap-[3px] [direction:ltr]" style={{ minWidth: "max-content" }}>
                {WEEKS.map((week, w) => (
                  <div key={w} className="flex flex-col gap-[3px]">
                    {week.map(({ day, commits }, d) => (
                      <motion.span
                        key={day}
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.2, delay: (w * DAYS + d) * 0.001 }}
                        className={`h-[11px] w-[11px] rounded-[3px] ${levelClass[level(commits)]}`}
                        title={`${day}: ${commits} ${commits === 1 ? "commit" : "commits"}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="mr-auto">
                Commits to my public repositories, up to {COMMIT_ACTIVITY.to}
              </span>
              <span>Less</span>
              {levelClass.map((c, i) => (
                <span key={i} className={`h-[11px] w-[11px] rounded-[3px] ${c}`} />
              ))}
              <span>More</span>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {GITHUB_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col justify-center gradient-border p-5"
              >
                <p className="font-display text-2xl font-bold text-gradient">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pinned repos */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {REPOS.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-2xl border border-border bg-card/60 p-5 backdrop-blur transition-colors hover:border-primary/30"
            >
              <div className="flex items-center gap-2">
                <Github className="size-4 text-muted-foreground" />
                <span className="font-display text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                  {repo.name}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {repo.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {repo.topics.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: repo.languageColor }} />
                  {repo.language}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="size-3.5" />
                  {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="size-3.5" />
                  {repo.forks}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              <Github />
              View full GitHub profile
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
