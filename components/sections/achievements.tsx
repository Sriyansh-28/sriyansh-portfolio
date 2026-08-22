"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, Trophy } from "lucide-react";
import { STATS } from "@/constants/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Counter } from "@/components/shared/counter";

const icons = [TrendingUp, Award, Trophy];

export function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Achievement"
          title="Amazon ML Summer School 2026"
          description="Selected among the very top of a highly competitive national applicant pool."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {STATS.map((stat, i) => {
            const Icon = icons[i % icons.length];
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-10 max-w-2xl text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm text-muted-foreground backdrop-blur">
            <span className="font-semibold text-foreground">Top ~2.2%</span>
            <span>of all applicants selected — a testament to consistent, applied ML fundamentals.</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Formally acknowledged by Amazon for completing the ML Summer School 2026 — an
            integrated program on core machine-learning concepts and their real-world applications,
            delivered virtually across July and August 2026.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
