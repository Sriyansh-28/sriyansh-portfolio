"use client";

import { motion } from "framer-motion";
import { Boxes, FlaskConical, GitBranch, Scale } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const pillars = [
  {
    icon: FlaskConical,
    title: "Experimental design",
    description:
      "Hypotheses written down first, proper controls, several seeds, corrected p-values. Null results get written up as null results.",
  },
  {
    icon: Scale,
    title: "LLM evaluation",
    description:
      "Self-correction under pressure, memory across 30 sessions, and a release gate for LLM routing changes.",
  },
  {
    icon: Boxes,
    title: "Applied ML",
    description:
      "Matching 1.73M business records on H100s, catching air leaks on a metro train, modelling light-based hospital networks.",
  },
  {
    icon: GitBranch,
    title: "Open work",
    description:
      "Code and configs are on GitHub, most of them with the results committed next to them.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="I like finding out whether it actually works"
          description="Research habits, engineering output."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal direction="right" className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I&apos;m <span className="font-medium text-foreground">Sriyansh</span>, an{" "}
              <span className="font-medium text-foreground">M.Tech AI student at NIT Jalandhar</span> with a
              B.Tech in Computer Science. Most of my projects start as a question: does the new method
              still win once the comparison is fair?
            </p>
            <p>
              Often it doesn&apos;t. On a metro train&apos;s air compressor, a{" "}
              <span className="font-medium text-primary">one-line rule</span> caught the same four failures
              as my multivariate model and raised fewer false alarms, so the rule is what I deployed. In my
              causal inference benchmark, a <span className="font-medium text-accent">tuned X-learner</span>{" "}
              matched or beat the neural model on synthetic data once both got the same tuning budget. The neural
              model won on IHDP. Both results are in the repo.
            </p>
            <p>
              My first-author paper on explainable deep learning for hospital body-sensor networks was
              accepted in December 2026. I&apos;m looking for research engineer and applied scientist roles
              where the experiment and the system that comes out of it are the same person&apos;s job.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group gradient-border p-5"
              >
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <pillar.icon className="size-5" />
                </div>
                <h3 className="font-display text-base font-semibold">{pillar.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
