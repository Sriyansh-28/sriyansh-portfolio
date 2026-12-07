"use client";

import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Quote } from "lucide-react";
import { PUBLICATIONS } from "@/constants/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Research() {
  return (
    <section id="research" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Research"
          title="Accepted & peer-reviewed"
          description="Applying deep learning, explainable AI, and reinforcement learning to real-world problems with statistical rigor."
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-6">
          {PUBLICATIONS.map((pub, i) => (
            <motion.article
              key={pub.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/30 sm:p-8"
            >
              <Quote className="absolute -right-3 -top-3 size-24 text-primary/5" />

              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                  <BookOpen className="size-6" />
                </span>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{pub.status}</Badge>
                    <Badge variant="outline">{pub.date}</Badge>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
                    {pub.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-primary">{pub.venue}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pub.description}
                  </p>

                  {pub.url && (
                    <Button size="sm" variant="outline" className="mt-5" asChild>
                      <a href={pub.url} target="_blank" rel="noopener noreferrer">
                        Read paper
                        <ExternalLink />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
