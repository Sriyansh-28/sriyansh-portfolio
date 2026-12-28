import { Github, Linkedin, Mail, FileText, MessageCircle } from "lucide-react";
import type { NavItem, SocialLink } from "@/types";

export const SITE = {
  name: "Sriyansh",
  fullName: "Sriyansh",
  role: "Research Engineer",
  // Shown after "I'm" in the hero, so each one carries its own article.
  roles: [
    "a research engineer",
    "an applied scientist",
    "an AI researcher",
    "an M.Tech AI student",
  ],
  headline:
    "Research engineering in LLM evaluation, agent memory and explainable deep learning.",
  description:
    "M.Tech AI student and first-author researcher at NIT Jalandhar, looking for research engineer and applied scientist roles. I run experiments on LLM evaluation, agent memory and explainable deep learning, and I report the results even when the simple baseline wins.",
  location: "India",
  email: "sriyansh.0228@gmail.com",
  url: "https://sriyansh-portfolio1.vercel.app",
  resume: "/resume.pdf",
  github: "https://github.com/Sriyansh-28",
  githubUsername: "Sriyansh-28",
  linkedin: "https://www.linkedin.com/in/sriyansh-477a2020a",
  whatsappNumber: "+91 93693 28764",
  whatsapp: "https://wa.me/919369328764",
  twitter: "@sriyansh",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: SITE.github, icon: Github },
  { label: "LinkedIn", href: SITE.linkedin, icon: Linkedin },
  { label: "WhatsApp", href: SITE.whatsapp, icon: MessageCircle },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
  { label: "Resume", href: SITE.resume, icon: FileText },
];
