"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, ExternalLink, Quote } from "lucide-react";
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

                  {pub.certificate && (
                    <a
                      href={pub.certificate.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/cert mt-5 flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 transition-colors hover:border-primary/40"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover/cert:bg-primary group-hover/cert:text-primary-foreground">
                        <Award className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-foreground">
                          {pub.certificate.name}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {pub.certificate.issuer} · {pub.certificate.date}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary">
                        {pub.certificate.urlLabel ?? "View"}
                        <ExternalLink className="size-3.5" />
                      </span>
                    </a>
                  )}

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
