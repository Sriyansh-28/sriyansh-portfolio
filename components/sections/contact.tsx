"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, MessageCircle, Send } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/constants/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "someone"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Open to research engineer and applied scientist roles, and to research collaborations. My inbox is always open."
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left — links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5"
          >
            <div className="gradient-border p-6">
              <p className="text-sm text-muted-foreground">Email me directly</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all font-display text-base font-semibold text-foreground transition-colors hover:text-primary sm:text-lg"
                >
                  {SITE.email}
                </a>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                </button>
              </div>
            </div>

            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group gradient-border flex items-center justify-between gap-3 p-6"
            >
              <div>
                <p className="text-sm text-muted-foreground">Chat on WhatsApp</p>
                <p className="mt-2 font-display text-base font-semibold text-foreground transition-colors group-hover:text-accent sm:text-lg">
                  {SITE.whatsappNumber}
                </p>
              </div>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <MessageCircle className="size-5" />
              </span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              {SOCIAL_LINKS.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary/30"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <link.icon className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{link.label}</span>
                </motion.a>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-card/60 p-5 text-sm text-muted-foreground backdrop-blur">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-medium text-foreground">Currently open</span> to new
                opportunities · {SITE.location}
              </span>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="gradient-border space-y-4 p-6 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input
                  id="name"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                required
                placeholder="Tell me about the role or project…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <Button type="submit" variant="gradient" size="lg" className="w-full">
              {sent ? (
                <>
                  <Check /> Opening your email client…
                </>
              ) : (
                <>
                  <Send /> Send message
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              This opens your email app with the message pre-filled.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
