"use client";

import { motion } from "framer-motion";
import { Boxes, GitBranch, Rocket, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const pillars = [
  {
    icon: Sparkles,
    title: "AI Engineering",
    description:
      "Turning LLM research into robust, tested, production systems — not demos that break on the second prompt.",
  },
  {
    icon: Rocket,
    title: "Practical Products",
    description:
      "I care about what ships: latency, evaluation, cost and reliability, measured with real metrics.",
  },
  {
    icon: Boxes,
    title: "LLMs & RAG",
    description:
      "Post-training (LoRA, QLoRA, SFT, DPO) and retrieval systems that ground models in real knowledge.",
  },
  {
    icon: GitBranch,
    title: "Open Source",
    description:
      "Building in the open, sharing pipelines and tooling, and learning relentlessly from the community.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering intelligence into products"
          description="From foundations in computer science to the frontier of generative AI."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal direction="right" className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I&apos;m <span className="font-medium text-foreground">Sriyansh</span> — an M.Tech AI student who
              likes the messy middle between a research paper and a product that people actually use. My
              path started with a B.Tech in Computer Science, where I fell for the elegance of algorithms,
              and it&apos;s now pointed squarely at large language models through an{" "}
              <span className="font-medium text-foreground">M.Tech in Artificial Intelligence at NIT Jalandhar</span>.
            </p>
            <p>
              Along the way I&apos;ve built the things I wanted to understand: a{" "}
              <span className="font-medium text-primary">config-driven post-training pipeline</span> that
              fine-tunes 7B models with LoRA and QLoRA, and a{" "}
              <span className="font-medium text-accent">hybrid retrieval QA engine</span> that fuses dense and
              sparse search to answer questions from documents. I&apos;m happiest when an idea has a
              Dockerfile, an evaluation harness, and a green CI badge next to it.
            </p>
            <p>
              I believe the best builders in this field are relentless learners and generous with what they
              ship. I work in the
              open, obsess over evaluation, and treat every project as a chance to get sharper — whether
              that&apos;s squeezing accuracy out of a fine-tune or shipping an in-browser demo that runs on
              WebGPU.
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
