import type { Metadata } from "next";
import { SITE } from "@/constants/site";

const title = `${SITE.name} — ${SITE.role} · LLMs, RAG & Post-Training`;
const description = SITE.description;

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: title,
    template: `%s · ${SITE.name}`,
  },
  description,
  applicationName: `${SITE.name} Portfolio`,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    "Sriyansh",
    "M.Tech AI Student",
    "M.Tech Artificial Intelligence",
    "Generative AI Engineer",
    "LLM Engineer",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "RAG",
    "Post-Training",
    "LoRA",
    "QLoRA",
    "Fine-tuning",
    "Machine Learning",
    "PyTorch",
    "LangChain",
    "NIT Jalandhar",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    title,
    description,
    siteName: `${SITE.name} — Portfolio`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${SITE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: SITE.twitter,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    jobTitle: SITE.role,
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.location,
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Dr. B. R. Ambedkar National Institute of Technology Jalandhar",
      },
      { "@type": "CollegeOrUniversity", name: "AKTU" },
    ],
    knowsAbout: [
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Post-Training",
      "LoRA",
      "QLoRA",
      "Machine Learning",
      "PyTorch",
      "LangChain",
    ],
    sameAs: [SITE.github, SITE.linkedin],
  };
}
