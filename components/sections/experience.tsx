"use client";

import { motion } from "framer-motion";
import { TIMELINE } from "@/constants/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & Milestones"
          description="No traditional job titles yet — just a track record of building, publishing, and getting selected."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* vertical line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {TIMELINE.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className={`relative flex flex-col gap-4 sm:flex-row sm:items-center ${
                    left ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* node */}
                  <div className="absolute left-4 z-10 -translate-x-1/2 sm:left-1/2">
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-card">
                      <item.icon className="size-4 text-primary" />
                      {item.highlight && (
                        <span className="absolute inset-0 animate-ping rounded-full border border-primary/40" />
                      )}
                    </span>
                  </div>

                  {/* card */}
                  <div className={`sm:w-1/2 ${left ? "sm:pr-10 sm:text-right" : "sm:pl-10"} pl-12 sm:pl-0`}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="group rounded-2xl border border-border bg-card/60 p-5 backdrop-blur transition-colors hover:border-primary/30"
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          left ? "sm:justify-end" : ""
                        }`}
                      >
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {item.period}
                        </span>
                        {item.highlight && <Badge variant="accent">Highlight</Badge>}
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                      <p className="text-sm font-medium text-accent">{item.organization}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <div className={`mt-3 flex flex-wrap gap-1.5 ${left ? "sm:justify-end" : ""}`}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
