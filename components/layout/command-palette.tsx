"use client";

import { useCallback, useEffect, useState } from "react";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
  MessageCircle,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { NAV_ITEMS, SITE } from "@/constants/site";
import { scrollToSection } from "@/lib/utils";

const OPEN_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (e.key === "/" && /input|textarea/i.test((e.target as HTMLElement)?.tagName)) return;
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const openHandler = () => setOpen(true);
    document.addEventListener("keydown", down);
    window.addEventListener(OPEN_EVENT, openHandler);
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener(OPEN_EVENT, openHandler);
    };
  }, []);

  const runCommand = useCallback((action: () => void) => {
    setOpen(false);
    // Wait for the dialog to close before scrolling/navigating.
    requestAnimationFrame(() => setTimeout(action, 120));
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
          >
            <Command
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
              label="Command palette"
            >
              <div className="flex items-center gap-2 border-b border-border px-4">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <Command.Input
                  autoFocus
                  placeholder="Search sections, links, actions…"
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline-block">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[min(60vh,360px)] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                  No results found.
                </Command.Empty>

                <Command.Group heading="Navigate">
                  <Item
                    icon={Home}
                    onSelect={() => runCommand(() => window.scrollTo({ top: 0, behavior: "smooth" }))}
                  >
                    Home
                  </Item>
                  {NAV_ITEMS.map((item) => (
                    <Item
                      key={item.href}
                      icon={ArrowUpRight}
                      onSelect={() => runCommand(() => scrollToSection(item.href.replace("#", "")))}
                    >
                      {item.label}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Links">
                  <Item icon={Github} onSelect={() => runCommand(() => window.open(SITE.github, "_blank"))}>
                    GitHub
                  </Item>
                  <Item icon={Linkedin} onSelect={() => runCommand(() => window.open(SITE.linkedin, "_blank"))}>
                    LinkedIn
                  </Item>
                  <Item icon={MessageCircle} onSelect={() => runCommand(() => window.open(SITE.whatsapp, "_blank"))}>
                    WhatsApp
                  </Item>
                  <Item icon={Mail} onSelect={() => runCommand(() => window.open(`mailto:${SITE.email}`))}>
                    Email me
                  </Item>
                  <Item icon={FileText} onSelect={() => runCommand(() => window.open(SITE.resume, "_blank"))}>
                    Download résumé
                  </Item>
                </Command.Group>

                <Command.Group heading="Actions">
                  <Item
                    icon={resolvedTheme === "dark" ? Sun : Moon}
                    onSelect={() => runCommand(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                  >
                    Toggle theme
                  </Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Item({
  children,
  icon: Icon,
  onSelect,
}: {
  children: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/90 transition-colors aria-selected:bg-primary/15 aria-selected:text-foreground data-[selected=true]:bg-primary/15"
    >
      <Icon className="size-4 text-muted-foreground" />
      {children}
    </Command.Item>
  );
}
