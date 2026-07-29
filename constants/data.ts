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
    title: "LLM Post-Training & Domain Adaptation",
    category: "Post-Training",
    tagline: "Adapt open 7B LLaMA models to any domain — cheaply and reproducibly.",
    description:
      "A LoRA post-training pipeline for domain adaptation of open 7B LLaMA-family LLMs. Covers the full lifecycle — data preparation, instruction tuning, automated evaluation, adapter merging, and serving — so a general base model can be turned into a specialist for a private domain at a fraction of full fine-tuning cost.",
    field: "LLM Fine-Tuning · NLP · Parameter-Efficient Training",
    application:
      "Lets companies build private domain assistants (legal, medical, support, finance) on their own data without the cost of full fine-tuning — the core workflow behind most enterprise LLM customization.",
    stack: [
      "LoRA",
      "QLoRA",
      "LLaMA",
      "HuggingFace",
      "Transformers",
      "PEFT",
      "FastAPI",
      "Docker",
    ],
    highlights: [
      "Parameter-efficient LoRA / QLoRA tuning of 7B LLaMA models",
      "End-to-end: data prep → instruction tuning → eval → merge → serve",
      "Automated evaluation harness for regression tracking",
      "Adapter merging and containerized serving layer",
    ],
    metrics: [
      { label: "Base Model", value: "7B" },
      { label: "Method", value: "LoRA" },
      { label: "Lifecycle", value: "E2E" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/llm-post-training-domain-adaptation",
    featured: true,
    accent: "primary",
  },
  {
    id: "hybrid-doc-qa",
    title: "Hybrid AI Document Q&A",
    category: "RAG",
    tagline: "Dense + sparse retrieval, fused with Reciprocal Rank Fusion.",
    description:
      "A retrieval-augmented document QA system that combines dense (FAISS) and sparse (BM25) retrieval, fused with Reciprocal Rank Fusion for high-recall answers. Exposed through a clean FastAPI REST layer, measured with IR metrics (MRR, Recall@K, Precision@K), and shipped with GitHub Actions CI/CD and containerized deployment.",
    field: "Information Retrieval · RAG · Search Engineering",
    application:
      "Powers accurate enterprise knowledge search over large document sets — legal discovery, research libraries, and internal wikis — where recall and traceability matter more than a single embedding model can deliver.",
    stack: ["Python", "LangChain", "FAISS", "BM25", "RRF", "FastAPI", "Docker", "GitHub Actions"],
    highlights: [
      "Hybrid retrieval: dense (FAISS) + sparse (BM25)",
      "Reciprocal Rank Fusion for robust re-ranking",
      "Rigorous IR evaluation — MRR, Recall@K, Precision@K",
      "FastAPI REST layer with CI/CD and containerized deploy",
    ],
    metrics: [
      { label: "Retrieval", value: "Hybrid" },
      { label: "Fusion", value: "RRF" },
      { label: "Pipeline", value: "CI/CD" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/Hybrid-AI-System-for-Document-Q-A",
    featured: true,
    accent: "accent",
  },
  {
    id: "docuask",
    title: "DocuAsk — Full-Stack Document Q&A",
    category: "RAG",
    tagline: "Upload a PDF, ask questions, get answers with sources — and telemetry.",
    description:
      "A full-stack document Q&A web app (React + FastAPI). Upload a PDF or paste text, ask natural-language questions, and get grounded answers with the exact source passages — backed by a live feedback and telemetry dashboard that tracks answer quality over time.",
    field: "Applied AI · Full-Stack Engineering · Product",
    application:
      "A blueprint for shipping AI document assistants as real products — customer-support portals, SaaS knowledge tools — where source attribution and usage telemetry drive trust and iteration.",
    stack: ["React", "FastAPI", "Python", "RAG", "Vite", "Docker", "Telemetry"],
    highlights: [
      "React + FastAPI full-stack architecture",
      "Answers cite the exact source passages",
      "Live feedback + telemetry dashboard",
      "PDF upload and free-text ingestion",
    ],
    metrics: [
      { label: "Stack", value: "Full-Stack" },
      { label: "Answers", value: "Cited" },
      { label: "Insights", value: "Telemetry" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/docuask",
    accent: "accent",
  },
  {
    id: "rag-doc-qa",
    title: "RAG Document Question-Answering",
    category: "RAG",
    tagline: "Semantic search over your documents with grounded, cited answers.",
    description:
      "A retrieval-augmented generation pipeline that answers natural-language questions over custom document collections. Ingests PDF, DOCX, TXT, Markdown and CSV, chunks with overlap, embeds via Sentence-Transformers (all-MiniLM-L6-v2), indexes in FAISS, and grounds an LLM on the top-k passages to reduce hallucinations — all wrapped in a Streamlit app.",
    field: "NLP · Semantic Search · Vector Retrieval",
    application:
      "A ready-to-deploy research and support assistant — point it at any corpus and query it in plain language, with citations back to the source chunk. Deployable one-click to Hugging Face Spaces or Render.",
    stack: [
      "LangChain",
      "Sentence-Transformers",
      "FAISS",
      "Streamlit",
      "PyPDF",
      "HuggingFace",
    ],
    highlights: [
      "Multi-format ingestion (PDF, DOCX, TXT, MD, CSV)",
      "Recursive chunking (800 chars / 150 overlap) + MiniLM embeddings",
      "Grounding prompts keep answers traceable to sources",
      "Evaluated with recall@k, MRR, groundedness & latency",
    ],
    metrics: [
      { label: "Embeddings", value: "MiniLM" },
      { label: "Index", value: "FAISS" },
      { label: "UI", value: "Streamlit" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/RAG-Based-Document-Question-Answering-System",
    accent: "primary",
  },
  {
    id: "llm-eval-pipeline",
    title: "Automated LLM Test & Evaluation Pipeline",
    category: "LLM Ops",
    tagline: "A CI-grade harness for testing and benchmarking LLM systems.",
    description:
      "A Python framework for automated testing, evaluation, benchmark execution and performance analysis of LLM systems. It turns subjective 'does the model still work?' checks into repeatable, quantitative runs — the guardrail you need before shipping a prompt, model or pipeline change.",
    field: "LLM Evaluation · MLOps · Quality Engineering",
    application:
      "Acts as a CI gate for LLM applications — catch regressions when you swap models, tune prompts, or upgrade a RAG pipeline, so teams ship changes with evidence instead of vibes.",
    stack: ["Python", "Pytest", "Benchmarking", "Metrics", "Evaluation", "CI"],
    highlights: [
      "Automated LLM testing and benchmark execution",
      "Quantitative performance analysis and reporting",
      "Repeatable, regression-catching evaluation runs",
      "Pluggable across models and pipelines",
    ],
    metrics: [
      { label: "Focus", value: "Eval" },
      { label: "Runs", value: "Automated" },
      { label: "Use", value: "CI Gate" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/Automated-Test-Evaluation-Pipeline-for-LLM-Systems",
    accent: "accent",
  },
  {
    id: "tcn-shap-thesis",
    title: "Explainable Temporal Deep Learning (Thesis)",
    category: "Research",
    tagline: "Temporal Convolutional Networks made interpretable with SHAP.",
    description:
      "A thesis implementation pairing Temporal Convolutional Networks (TCN) with SHAP (SHapley Additive exPlanations) to model sequential signals and explain the model's predictions — combining strong sequence modeling with the interpretability that high-stakes domains demand.",
    field: "Explainable AI · Deep Learning · Time-Series Research",
    application:
      "Interpretable models for sequential and time-series data where a black box isn't acceptable — healthcare monitoring, signal processing and communications — so predictions can be trusted and audited.",
    stack: ["Python", "TCN", "SHAP", "PyTorch", "NumPy", "Pandas", "Jupyter"],
    highlights: [
      "Temporal Convolutional Networks for sequence modeling",
      "SHAP-based feature attribution for interpretability",
      "Research-grade experimentation in notebooks",
      "Explainability for high-stakes, sequential domains",
    ],
    metrics: [
      { label: "Model", value: "TCN" },
      { label: "Explain", value: "SHAP" },
      { label: "Type", value: "Thesis" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/TCN_SHAP_VLC_MBSN_Thesis-Implementation",
    accent: "primary",
  },
  {
    id: "stress-detection",
    title: "Stress Detection Using Machine Learning",
    category: "Research",
    tagline: "Published research — probabilistic stress detection with Naive Bayes.",
    description:
      "The machine-learning work behind my peer-reviewed IJRASET publication: a Naive Bayes classifier that detects stress from behavioural signals, with feature engineering and evaluation on real-world data. A compact, well-understood model applied to a meaningful health problem.",
    field: "Applied Machine Learning · Health · Classification",
    application:
      "A lightweight approach to early stress and well-being screening from behavioural data — the kind of model that can run cheaply inside wellness apps or preventive-health tools.",
    stack: ["Python", "Scikit-learn", "Naive Bayes", "Pandas", "NumPy", "Jupyter"],
    highlights: [
      "Peer-reviewed and published in IJRASET (April 2023)",
      "Probabilistic Naive Bayes classifier",
      "Feature engineering on behavioural signals",
      "Evaluated on real-world data",
    ],
    metrics: [
      { label: "Status", value: "Published" },
      { label: "Model", value: "Naive Bayes" },
      { label: "Venue", value: "IJRASET" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/Stress-Detection-Using-ML",
    accent: "accent",
  },
  {
    id: "ab-experiment",
    title: "Cookie Cats A/B Test Analysis",
    category: "Analytics",
    tagline: "A rigorous ship / don't-ship call from a real retention experiment.",
    description:
      "An A/B testing portfolio project analysing the classic Cookie Cats gate-placement retention experiment. Brings real statistical rigor — two-proportion z-test, confidence intervals and power analysis — to a concrete product decision, ending in a clear ship / don't-ship recommendation.",
    field: "Statistics · Product & Experimentation Analytics",
    application:
      "The exact workflow product and growth teams use to decide whether a feature change helps — turning raw experiment data into a defensible, statistically-backed recommendation.",
    stack: ["Python", "Pandas", "SciPy", "Statsmodels", "Matplotlib", "Jupyter"],
    highlights: [
      "Two-proportion z-test with confidence intervals",
      "Statistical power analysis",
      "Clear, decision-oriented ship / don't-ship call",
      "End-to-end experiment analysis narrative",
    ],
    metrics: [
      { label: "Method", value: "z-test" },
      { label: "Rigor", value: "Power" },
      { label: "Output", value: "Decision" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/conversion-ab-experiment",
    accent: "primary",
  },
  {
    id: "olist-analytics",
    title: "Olist E-Commerce Analytics",
    category: "Analytics",
    tagline: "SQL-first business analytics over ~100k Brazilian e-commerce orders.",
    description:
      "A SQL and spreadsheet analytics project on the Olist Brazilian e-commerce dataset (~100k orders): a SQLite schema, business-question queries, a data-quality audit, CSV exports and matplotlib charts. Pure Python + SQL — analytics fundamentals done properly, no ML.",
    field: "SQL · Business Intelligence · Data Analytics",
    application:
      "Mirrors day-one analyst work at any e-commerce or marketplace company — modelling orders, answering revenue/delivery/review questions in SQL, and auditing data quality to support decisions.",
    stack: ["Python", "SQL", "SQLite", "Pandas", "Matplotlib"],
    highlights: [
      "SQLite schema over ~100k orders",
      "Business-question SQL queries",
      "Data-quality audit and CSV exports",
      "matplotlib charts for reporting",
    ],
    metrics: [
      { label: "Orders", value: "~100k" },
      { label: "Engine", value: "SQL" },
      { label: "Scope", value: "BI" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/olist-ecommerce-analytics",
    accent: "accent",
  },
];

export const PROJECT_FILTERS = [
  "All",
  "Post-Training",
  "RAG",
  "LLM Ops",
  "Research",
  "Analytics",
] as const;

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
    name: "llm-post-training-domain-adaptation",
    description:
      "LoRA post-training pipeline for domain adaptation of open 7B LLaMA-family LLMs — data prep, instruction tuning, automated evaluation, merging and serving.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/llm-post-training-domain-adaptation",
    topics: ["llm", "lora", "fine-tuning"],
  },
  {
    name: "Hybrid-AI-System-for-Document-Q-A",
    description:
      "Hybrid retrieval (FAISS + BM25 + RRF) document question answering with a FastAPI service, IR metrics and CI/CD.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/Hybrid-AI-System-for-Document-Q-A",
    topics: ["rag", "retrieval", "fastapi"],
  },
  {
    name: "docuask",
    description:
      "Full-stack document Q&A web app (React + FastAPI) — answers with source passages plus a live feedback/telemetry dashboard.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/docuask",
    topics: ["rag", "react", "fastapi"],
  },
  {
    name: "Automated-Test-Evaluation-Pipeline-for-LLM-Systems",
    description:
      "A Python framework for automated LLM testing, evaluation, benchmark execution and performance analysis.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/Automated-Test-Evaluation-Pipeline-for-LLM-Systems",
    topics: ["llm", "evaluation", "mlops"],
  },
  {
    name: "conversion-ab-experiment",
    description:
      "A/B test analysis — Cookie Cats retention experiment with two-proportion z-test, confidence intervals and power analysis.",
    language: "Jupyter Notebook",
    languageColor: "#DA5B0B",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/conversion-ab-experiment",
    topics: ["statistics", "ab-testing", "analytics"],
  },
  {
    name: "olist-ecommerce-analytics",
    description:
      "SQL & spreadsheet analytics on the Olist e-commerce dataset (~100k orders): SQLite schema, queries, data-quality audit and charts.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/olist-ecommerce-analytics",
    topics: ["sql", "analytics", "bi"],
  },
];

export const GITHUB_STATS = [
  { label: "Public Repositories", value: "11" },
  { label: "Primary Language", value: "Python" },
  { label: "Focus", value: "AI / LLMs" },
  { label: "Contributions", value: "Active" },
];
