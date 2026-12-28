import type { Metadata } from "next";
import { SITE } from "@/constants/site";

const title = `${SITE.name} — ${SITE.role} · LLM Evaluation, Agent Memory & Applied ML`;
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
    "Research Engineer",
    "Applied Scientist",
    "AI Researcher",
    "M.Tech Artificial Intelligence",
    "LLM Evaluation",
    "Experimental Design",
    "Causal Inference",
    "Large Language Models",
    "Agentic Memory Consolidation",
    "GraphRAG",
    "Retrieval-Augmented Generation",
    "RAG",
    "Entity Resolution",
    "Post-Training",
    "LoRA",
    "QLoRA",
    "Fine-tuning",
    "Reinforcement Learning",
    "Double DQN",
    "SHAP Explainability",
    "XGBoost",
    "NVIDIA H100",
    "CUDA",
    "Machine Learning",
    "PyTorch",
    "LangChain",
    "Next.js",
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
    // The hero names the roles I am looking for; structured data states what I am today.
    jobTitle: "M.Tech AI Student & Researcher",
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
      {
        "@type": "CollegeOrUniversity",
        name: "IIMT College of Engineering, Greater Noida (AKTU)",
      },
    ],
    knowsAbout: [
      "LLM Evaluation",
      "Experimental Design",
      "Causal Inference",
      "Large Language Models",
      "Agentic Memory Consolidation",
      "GraphRAG",
      "Retrieval-Augmented Generation",
      "Entity Resolution",
      "Post-Training",
      "LoRA",
      "QLoRA",
      "Reinforcement Learning",
      "SHAP Explainability",
      "Machine Learning",
      "PyTorch",
      "XGBoost",
      "NVIDIA H100",
      "CUDA",
      "LangChain",
    ],
    sameAs: [SITE.github, SITE.linkedin],
  };
}
