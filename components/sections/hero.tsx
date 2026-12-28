"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { SITE } from "@/constants/site";
import { scrollToSection } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Typing } from "@/components/shared/typing";
import { Particles } from "@/components/shared/particles";
import { Magnetic } from "@/components/shared/magnetic";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <Particles className="absolute inset-0 h-full w-full" quantity={60} />

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col gap-6">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Open to research engineer &amp; applied scientist roles
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m <span className="text-gradient-animated">Sriyansh</span>.
            </motion.h1>

            <motion.div
              variants={item}
              className="flex min-h-[2.5rem] items-center font-display text-xl font-medium text-muted-foreground sm:text-2xl md:text-3xl"
            >
              <span className="mr-2 text-foreground">I&apos;m</span>
              <Typing words={[...SITE.roles]} className="text-gradient font-semibold" />
            </motion.div>

            <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {SITE.description}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <Button variant="gradient" size="lg" onClick={() => scrollToSection("projects")}>
                  View Projects
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Button>
              </Magnetic>
              <Button variant="outline" size="lg" asChild>
                <a href={SITE.resume} download>
                  <Download />
                  Download Résumé
                </a>
              </Button>
              <Button variant="ghost" size="lg" onClick={() => scrollToSection("contact")}>
                <Mail />
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap items-center gap-5 pt-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-primary" />
                {SITE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-4 text-accent" />
                LLM evaluation · Agent memory · Explainable ML
              </span>
            </motion.div>
          </motion.div>

          <HeroAvatar />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function HeroAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block"
    >
      <motion.div
        className="absolute inset-0 rounded-full border border-primary/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_20px] shadow-primary" />
      </motion.div>
      <motion.div
        className="absolute inset-6 rounded-full border border-accent/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_18px] shadow-accent" />
      </motion.div>

      <div className="absolute inset-12 overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-primary/20 via-card to-accent/20 backdrop-blur-sm">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="flex h-full w-full items-center justify-center">
          <motion.span
            className="font-display text-8xl font-bold text-gradient"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            S
          </motion.span>
        </div>
      </div>

      {["7B", "RAG", "LoRA", "SFT"].map((label, i) => (
        <motion.span
          key={label}
          className="absolute rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur-md"
          style={{
            top: `${[10, 30, 70, 85][i]}%`,
            left: `${[80, -6, 90, 6][i]}%`,
          }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
        >
          {label}
        </motion.span>
      ))}
    </motion.div>
  );
}
