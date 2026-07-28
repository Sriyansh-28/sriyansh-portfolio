"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/constants/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Marquee } from "@/components/shared/marquee";

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((c) => c.skills);
const firstHalf = ALL_SKILLS.slice(0, Math.ceil(ALL_SKILLS.length / 2));
const secondHalf = ALL_SKILLS.slice(Math.ceil(ALL_SKILLS.length / 2));

export function TechStack() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools of the trade"
          description="The languages, frameworks, and platforms I reach for when building AI systems."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, ci) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              className="group gradient-border p-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                  <category.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-semibold">{category.title}</h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.05 * si }}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="cursor-default rounded-lg border border-border bg-secondary/40 px-3 py-1.5 text-sm text-foreground/85 transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4">
          <Marquee items={firstHalf} />
          <Marquee items={secondHalf} reverse />
        </div>
      </div>
    </section>
  );
}
