import {
  Brain,
  FileText,
  FolderGit2,
  GraduationCap,
  Code2,
  Sparkles,
  Layers,
  Cpu,
} from "lucide-react";
import type {
  TimelineItem,
  Project,
  SkillCategory,
  Publication,
  Stat,
  Repo,
} from "@/types";

/* -------------------------------------------------------------------------- */
/*                            Experience Timeline                             */
/* -------------------------------------------------------------------------- */

export const TIMELINE: TimelineItem[] = [
  {
    id: "amazon-ml",
    period: "2026",
    title: "Amazon ML Summer School",
    organization: "Amazon",
    description:
      "Selected among the top 3,000 from 134,000+ applicants for Amazon's flagship machine learning program — an intensive curriculum led by Amazon scientists spanning deep learning, sequential decision making, and large-scale ML systems.",
    tags: ["Machine Learning", "Deep Learning", "Selective"],
    icon: Sparkles,
    highlight: true,
  },
  {
    id: "mtech",
    period: "2025 — 2027",
    title: "M.Tech, Artificial Intelligence",
    organization: "Dr. B. R. Ambedkar NIT Jalandhar",
    description:
      "Pursuing a Master's degree focused on modern AI — large language models, retrieval systems, reinforcement learning from human feedback, and the engineering practices that take research from a notebook to production.",
    tags: ["LLMs", "RLHF", "Research"],
    icon: GraduationCap,
    highlight: true,
  },
  {
    id: "projects",
    period: "2024 — Present",
    title: "Major AI Engineering Projects",
    organization: "Independent & Open Source",
    description:
      "Designed and shipped end-to-end AI systems: a config-driven LLM post-training pipeline (LoRA/QLoRA on a 7B model) and a hybrid retrieval document QA engine with CI/CD, evaluation harnesses, and containerized deployment.",
    tags: ["Post-Training", "RAG", "MLOps"],
    icon: FolderGit2,
    highlight: true,
  },
  {
    id: "research",
    period: "Apr 2023",
    title: "Research Publication",
    organization: "IJRASET",
    description:
      "Published peer-reviewed research on stress detection using the Naive Bayes algorithm, applying probabilistic machine learning to a real-world behavioural health problem.",
    tags: ["Peer Reviewed", "ML", "NLP"],
    icon: FileText,
  },
  {
    id: "btech",
    period: "2019 — 2023",
    title: "B.Tech, Computer Science",
    organization: "AKTU",
    description:
      "Built strong foundations in algorithms, data structures, object-oriented design, and software engineering — the groundwork for a career in applied AI.",
    tags: ["CS Fundamentals", "OOP", "DSA"],
    icon: GraduationCap,
  },
];

/* -------------------------------------------------------------------------- */
/*                             Featured Projects                              */
/* -------------------------------------------------------------------------- */

export const PROJECTS: Project[] = [
  {
    id: "llm-post-training",
    title: "LLM Post-Training Pipeline",
    category: "Post-Training",
    tagline: "Fine-tune, evaluate and deploy 7B models — end to end.",
    description:
      "A config-driven pipeline for supervised fine-tuning of large language models with LoRA and QLoRA. Fine-tuned a 7B LLaMA model on 50K+ curated examples, added a reproducible evaluation harness, and shipped both a Dockerized API and an in-browser demo running fully client-side on WebGPU.",
    stack: [
      "LoRA",
      "QLoRA",
      "LLaMA",
      "HuggingFace",
      "Transformers",
      "FastAPI",
      "Docker",
      "Transformers.js",
      "WebGPU",
    ],
    highlights: [
      "Fine-tuned a 7B LLM with parameter-efficient LoRA / QLoRA",
      "Curated and trained on 50,000+ instruction examples",
      "Reached 85% domain accuracy on held-out evaluations",
      "Fully config-driven, reproducible training pipeline",
      "In-browser inference demo powered by WebGPU",
      "Containerized deployment with a FastAPI serving layer",
      "Built-in evaluation harness for regression tracking",
    ],
    metrics: [
      { label: "Model Size", value: "7B" },
      { label: "Training Data", value: "50K+" },
      { label: "Domain Accuracy", value: "85%" },
    ],
    githubUrl: "https://github.com/Sriyansh-28",
    liveUrl: "https://github.com/Sriyansh-28",
    featured: true,
    accent: "primary",
  },
  {
    id: "hybrid-doc-qa",
    title: "Hybrid AI Document Question Answering",
    category: "RAG",
    tagline: "Dense + sparse retrieval, fused with Reciprocal Rank Fusion.",
    description:
      "A retrieval-augmented document QA system combining dense (FAISS) and sparse (BM25) retrieval, fused with Reciprocal Rank Fusion for high-recall answers. Exposed through a clean FastAPI REST layer, measured with IR metrics (MRR, Recall@K, Precision@K), and shipped with GitHub Actions CI/CD and containerized deployment.",
    stack: [
      "Python",
      "LangChain",
      "FAISS",
      "BM25",
      "RRF",
      "FastAPI",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "Hybrid retrieval: dense (FAISS) + sparse (BM25)",
      "Reciprocal Rank Fusion for robust re-ranking",
      "Clean REST API built with FastAPI",
      "Rigorous IR evaluation — MRR, Recall@K, Precision@K",
      "Automated CI/CD with GitHub Actions",
      "Containerized, reproducible deployment",
    ],
    metrics: [
      { label: "Retrieval", value: "Hybrid" },
      { label: "Fusion", value: "RRF" },
      { label: "Pipeline", value: "CI/CD" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/docuask",
    liveUrl: "https://github.com/Sriyansh-28/docuask",
    featured: true,
    accent: "accent",
  },
];

export const PROJECT_FILTERS = ["All", "Post-Training", "RAG"] as const;

/* -------------------------------------------------------------------------- */
/*                                Tech Stack                                  */
/* -------------------------------------------------------------------------- */

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: Code2,
    skills: ["Python", "SQL", "OOP"],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    icon: Brain,
    skills: [
      "RAG",
      "RLHF",
      "SFT",
      "LoRA",
      "DPO",
      "Prompt Engineering",
      "LangChain",
      "FAISS",
      "Model Evaluation",
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    icon: Layers,
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Transformers",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "platforms",
    title: "Platforms & Tools",
    icon: Cpu,
    skills: [
      "Git",
      "GitHub",
      "Claude",
      "ChatGPT",
      "Gemini",
      "Codex",
      "Claude Code",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                 Research                                   */
/* -------------------------------------------------------------------------- */

export const PUBLICATIONS: Publication[] = [
  {
    title: "Stress Detection Based on Naive Bayes Algorithm",
    status: "Peer Reviewed",
    venue: "IJRASET — International Journal for Research in Applied Science & Engineering Technology",
    date: "April 2023",
    description:
      "A machine-learning approach to detecting stress from behavioural signals using a probabilistic Naive Bayes classifier, with feature engineering and evaluation on real-world data.",
  },
];

/* -------------------------------------------------------------------------- */
/*                               Achievements                                 */
/* -------------------------------------------------------------------------- */

export const STATS: Stat[] = [
  {
    id: "applicants",
    label: "Total Applicants",
    value: 134421,
    description: "Competed nationally for the Amazon ML Summer School 2026.",
  },
  {
    id: "shortlisted",
    label: "Shortlisted",
    value: 31821,
    description: "Advanced past the initial qualification round.",
  },
  {
    id: "selected",
    label: "Finally Selected",
    value: 3000,
    prefix: "Top ",
    description: "Placed in the top cohort chosen for the program.",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  GitHub                                    */
/* -------------------------------------------------------------------------- */

export const REPOS: Repo[] = [
  {
    name: "llm-post-training",
    description:
      "Config-driven LoRA/QLoRA fine-tuning pipeline for 7B LLMs with an evaluation harness and a WebGPU browser demo.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28",
    topics: ["llm", "lora", "qlora", "fine-tuning"],
  },
  {
    name: "docuask",
    description:
      "Hybrid retrieval (FAISS + BM25 + RRF) document question answering with a FastAPI service and CI/CD.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/docuask",
    topics: ["rag", "retrieval", "fastapi", "langchain"],
  },
  {
    name: "sriyansh-portfolio",
    description:
      "This portfolio — built with Next.js 15, React 19, TypeScript, Tailwind CSS and Framer Motion.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/sriyansh-portfolio",
    topics: ["nextjs", "react", "portfolio", "typescript"],
  },
];

export const GITHUB_STATS = [
  { label: "Public Repositories", value: "10+" },
  { label: "Primary Language", value: "Python" },
  { label: "Focus", value: "AI / LLMs" },
  { label: "Contributions", value: "Active" },
];
