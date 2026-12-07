"use client";

import { motion } from "framer-motion";
import { Award, Globe2, Sparkles, TrendingUp, Trophy } from "lucide-react";
import { ACHIEVEMENTS, STATS } from "@/constants/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Counter } from "@/components/shared/counter";
import { Badge } from "@/components/ui/badge";

const statIcons = [Trophy, Award, TrendingUp];
const achievementIcons = [Trophy, Award, Sparkles, Globe2];

export function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title="Competitions, Fellowships & Recognition"
          description="National ML rankings, selective fellowships, and global AI hackathons."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {STATS.map((stat, i) => {
            const Icon = statIcons[i % statIcons.length];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden gradient-border p-7 text-center"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.06] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </span>
                  <Counter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="block font-display text-4xl font-bold text-gradient sm:text-5xl"
                  />
                  <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, i) => {
            const Icon = achievementIcons[i % achievementIcons.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-accent">{item.organization}</p>
                    </div>
                  </div>
                  <Badge variant={item.accent === "accent" ? "accent" : "default"}>
                    {item.badge}
                  </Badge>
                </div>

                <p className="mt-4 inline-flex w-fit rounded-lg border border-border bg-secondary/40 px-3 py-1 text-xs font-medium text-foreground">
                  {item.highlight}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
