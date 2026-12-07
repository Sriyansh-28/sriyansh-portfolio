import {
  Brain,
  FileText,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Code2,
  Network,
  Sparkles,
  Trophy,
  Cpu,
} from "lucide-react";
import type {
  Achievement,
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
    id: "springer-vlc",
    period: "Dec 2026",
    title: "First-Author Research Accepted (Springer)",
    organization: "1st Int'l Conference on Thermal, Manufacturing & Design (AI/ML Track)",
    description:
      "Accepted first-author paper on Explainable Deep Learning for VLC-Based Medical Body Sensor Networks — benchmarking 7 models across 5 seeds (0.665 dB RMSE with TCN), SHAP LOS/NLOS attributions, and a BER-constrained Double DQN (+7% throughput over tabular Q-learning).",
    tags: ["Springer", "First Author", "TCN + SHAP", "Double DQN"],
    icon: FileText,
    highlight: true,
  },
  {
    id: "competitions-2026",
    period: "2026",
    title: "Amazon ML Challenge, Summer School & Hackathons",
    organization: "Amazon · Hack4Hack · Meta",
    description:
      "Ranked 206 of 90,000 teams (top 0.23%, 0.988295 F0.5) in Amazon ML Challenge 2026; completed Amazon ML Summer School 2026 (top 3,000 of 1,34,421 registrations, official Letter of Acknowledgement); ranked 12th (R1) & 21st (R2, top 3.3%) as Team Lead in Hack4Hack 2026; selected among 20,000 global applicants for Meta Global AI Developer Hackathon.",
    tags: ["Top 0.23%", "Amazon ML", "Hackathons"],
    icon: Trophy,
    highlight: true,
  },
  {
    id: "mtech",
    period: "2025 — 2027",
    title: "M.Tech, Artificial Intelligence",
    organization: "Dr. B. R. Ambedkar NIT Jalandhar",
    description:
      "Pursuing a Master's degree in Artificial Intelligence (CGPA: 7.53) focused on LLMs, agentic memory consolidation, hybrid RAG, reinforcement learning, and GPU-accelerated ML systems.",
    tags: ["CGPA 7.53", "LLMs & GraphRAG", "Research"],
    icon: GraduationCap,
    highlight: true,
  },
  {
    id: "projects",
    period: "2024 — Present",
    title: "Flagship AI & GPU Engineering Systems",
    organization: "Independent & Open Source",
    description:
      "Built an entity-graph long-term memory consolidation system for LLM assistants (92.5% eval accuracy, live Next.js 15 inspector) and an H100 GPU multilingual entity-resolution pipeline matching 1.73M records across US, India & France (0.9895 macro F0.5).",
    tags: ["Agentic Memory", "NVIDIA H100", "RAG & Post-Training"],
    icon: FolderGit2,
    highlight: true,
  },
  {
    id: "research",
    period: "Apr 2023",
    title: "Research Publication",
    organization: "IJRASET",
    description:
      "Published peer-reviewed first-author research on stress detection using the Naive Bayes algorithm, including physiological dataset preprocessing, feature extraction, and classification.",
    tags: ["Peer Reviewed", "First Author", "Naive Bayes"],
    icon: FileText,
  },
  {
    id: "btech",
    period: "2019 — 2023",
    title: "B.Tech, Computer Science & Engineering",
    organization: "IIMT College of Engineering, Greater Noida · AKTU",
    description:
      "Graduated with 7.87 CGPA, building strong foundations in algorithms, data structures, object-oriented design, and software engineering.",
    tags: ["CGPA 7.87", "CS Fundamentals", "DSA"],
    icon: GraduationCap,
  },
];

/* -------------------------------------------------------------------------- */
/*                             Featured Projects                              */
/* -------------------------------------------------------------------------- */

export const PROJECTS: Project[] = [
  {
    id: "memory-lab",
    title: "Long-Term Memory Consolidation for LLM Assistants",
    category: "RAG",
    tagline: "Entity-graph memory & temporal fact supersession that beats episodic RAG under a 4k token budget.",
    description:
      "Built an evaluation harness and consolidated entity-graph memory system over 60 multi-turn sessions (160 probes) under a 4,000-token budget. Deterministic entity resolution (alias union-merging) and temporal fact supersession on a NetworkX MultiDiGraph achieve 92.5% accuracy — beating hybrid BM25+BGE RAG (77.5%) and full-history (65.0%). Includes a seeded temporal user simulator with realization/leak checks, a surface-form + LLM-judge audit pipeline, and a stateless Next.js 15 live memory inspector backed by shared Python/TypeScript graph fixtures.",
    field: "Agentic Memory Consolidation · GraphRAG · Hybrid Retrieval",
    application:
      "Gives conversational AI assistants coherent long-horizon memory across dozens of sessions — resolving aliases, superseding outdated facts, and avoiding stale preferences within strict context-window budgets.",
    stack: [
      "Python",
      "NetworkX",
      "BM25",
      "BGE Dense RAG",
      "RRF",
      "Next.js 15",
      "TypeScript",
      "Vitest",
    ],
    highlights: [
      "92.5% accuracy over 60 sessions (160 probes) vs. 77.5% hybrid BM25+BGE RAG & 65.0% full-history",
      "Deterministic alias union-merging & temporal supersession lift cross-alias recall from 37.5% to 87.5% (+50.0 pp)",
      "100.0% accuracy on changed-preference & stale-fact probes (vs. 75.0% episodic RAG) and 87.5% on long-horizon preferences",
      "Seeded temporal user simulator, surface-form + LLM-judge audit, and live Next.js 15 memory inspector",
    ],
    metrics: [
      { label: "Eval Accuracy", value: "92.5%" },
      { label: "Cross-Alias Lift", value: "+50.0 pp" },
      { label: "Session Probes", value: "160" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/memory-lab",
    liveUrl: "https://memory-lab-eight.vercel.app",
    featured: true,
    accent: "primary",
  },
  {
    id: "multilingual-entity-resolution",
    title: "Multilingual Entity Resolution",
    category: "ML Systems",
    tagline: "H100 GPU pipeline matching 1.73M business records across US, India & France at 0.9895 macro F0.5.",
    description:
      "Built an NVIDIA H100 GPU pipeline matching 1.73M business records across the US, India, and France using n-gram bi-encoders, XGBoost stacking, and a stage-2 model — achieving 0.9895 macro F0.5 (99.86% precision). XGBoost pruning and pre-filtering reduced candidate pairs from 86.6M to 6.6M (12.6×) while retaining 98.8% of true matches, and confident pseudo-labeling adapted multilingual-e5 cross-encoders to an unlabeled French split (implied French F0.5: 0.86 → 0.93), reaching a 0.988295 leaderboard score (Rank 206 / 90,000 teams in Amazon ML Challenge 2026).",
    field: "Entity Resolution · Multilingual NLP · GPU HPC Systems",
    application:
      "Powers large-scale catalog deduplication, cross-border merchant matching, and master data management across millions of noisy multilingual records where precision and candidate-pruning throughput matter.",
    stack: [
      "Python",
      "PyTorch",
      "XGBoost",
      "multilingual-e5",
      "NVIDIA H100",
      "RAPIDS cuDF",
      "PBS",
    ],
    highlights: [
      "Matches 1.73M records across US, India & France at 0.9895 macro F0.5 (99.86% precision)",
      "12.6× candidate pruning (86.6M → 6.6M pairs) with 98.8% true-match recall via XGBoost pre-filtering",
      "Pseudo-label adaptation of multilingual-e5 cross-encoders lifts unlabeled French F0.5 from 0.86 to 0.93",
      "0.988295 leaderboard score via confidence-based ensembling & per-source constraints (Top 0.23% of 90k teams)",
    ],
    metrics: [
      { label: "Macro F0.5", value: "0.9895" },
      { label: "Pair Pruning", value: "12.6×" },
      { label: "LB Score", value: "0.988295" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/multilingual-entity-resolution-h100",
    featured: true,
    accent: "accent",
  },
  {
    id: "responsible-ai",
    title: "Responsible AI & AI Ethics",
    category: "Alignment",
    tagline: "Formal grounding in AI ethics, fairness, and responsible deployment.",
    description:
      "Alongside building AI systems, I've invested in the ethics and governance side of the field — how to deploy models responsibly, weigh fairness and transparency, and reason about the societal impact of AI. This focus is backed by completed university-level coursework in AI ethics and the responsible use of AI, both independently verifiable.",
    field: "AI Ethics · Responsible AI · Governance",
    application:
      "The judgment layer behind trustworthy AI — knowing not just how to ship a model, but whether and when to, and how to keep it fair, transparent and accountable. Increasingly a hard requirement on serious AI and safety teams.",
    stack: [
      "AI Ethics",
      "Responsible AI",
      "Fairness",
      "Transparency",
      "Accountability",
      "AI Governance",
    ],
    highlights: [
      "University of Helsinki — Ethics of AI (2 ECTS), verifiable via MOOC.fi",
      "Responsible Use of AI in Education — certificate of completion",
      "Grounds every project in fairness, transparency and accountability",
    ],
    certificates: [
      {
        name: "Ethics of AI",
        issuer: "University of Helsinki · MOOC.fi",
        date: "July 2026",
        detail: "2 ECTS online course",
        url: "https://certificates.mooc.fi/validate/f21gb4uxmqw",
        urlLabel: "Verify",
      },
      {
        name: "Responsible Use of AI in Education",
        issuer: "Certificate of Completion",
        date: "July 2026",
        url: "/certificates/responsible-ai-in-education.pdf",
        urlLabel: "View PDF",
      },
    ],
    featured: true,
    accent: "primary",
  },
  {
    id: "alignment-invariants",
    title: "Alignment Invariants — LLM Behavioral Study",
    category: "Alignment",
    tagline: "Does an LLM keep self-correcting under pressure? A pre-registered study.",
    description:
      "A pre-registered behavioral study testing whether alignment-relevant LLM behaviors — specifically self-correction — stay reliable under conflicting instructions and adversarial conditions. Across 4 task families, 6 conditions and 36 tasks (216 paired trials), it isolates genuine self-critique from mere extra interaction using a turn-matched neutral-reprompt control, and reports the honest result: self-critique corrected 5/5 errors vs. 3/5 for reprompting, but the difference was not statistically significant (Holm-adjusted p = 0.500).",
    field: "AI Alignment · LLM Behavioral Evaluation · Experimental Design",
    application:
      "The rigorous, pre-registered evaluation methodology AI-safety and model-behavior teams use to test whether models reliably self-correct under adversarial or conflicting instructions — with honest reporting of null results instead of cherry-picked wins.",
    stack: ["Python", "Gemini API", "Pytest", "Statistical Testing", "Experimental Design"],
    highlights: [
      "Pre-registered design: 4 task families × 6 conditions × 36 tasks (216 paired trials)",
      "Turn-matched neutral-reprompt control isolates self-critique from extra interaction",
      "Honest null result: 5/5 vs. 3/5 self-correction, not significant (Holm-adjusted p = 0.500)",
      "Reproducible harness: content-addressed caching, budget accounting, 140 tests — replay with no new API calls",
    ],
    metrics: [
      { label: "Paired Trials", value: "216" },
      { label: "Conditions", value: "6" },
      { label: "Tests", value: "140" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/alignment-invariants",
    featured: true,
    accent: "primary",
  },
  {
    id: "causal-representation-learning",
    title: "Causal Representation Learning for Treatment Effects",
    category: "Research",
    tagline: "Do learned representations actually beat classic causal ML? A fair-fight benchmark.",
    description:
      "A reproducible benchmark asking whether neural representation learning improves heterogeneous treatment-effect (CATE) estimation over classic meta-learners (S/T/X-learners) — on the semi-synthetic IHDP dataset and a controlled synthetic data-generating process where confounding strength and treatment imbalance are dialed independently. The honest finding: under equal tuning budgets a tuned X-Learner matches or beats a TARNet-style neural model, and an apparent 'neural wins under high confounding' effect vanished once both got fair hyper-parameter selection.",
    field: "Causal Inference · Representation Learning · Experimental Rigor",
    application:
      "The evaluation discipline behind uplift modeling and individualized decisions — who actually benefits from a treatment, offer, or intervention — used across healthcare, economics and policy, with honest testing of when the heavier model is even worth it.",
    stack: ["Python", "PyTorch", "XGBoost", "scikit-learn", "NumPy", "pandas"],
    highlights: [
      "Four CATE estimators: S/T/X-learners vs. a TARNet-style neural model",
      "IHDP + a controlled synthetic DGP with tunable confounding & imbalance",
      "Fair-fight result: tuned X-Learner matches/beats neural under equal budgets",
      "30-seed protocol, PEHE metric, paired Wilcoxon tests with Holm-Bonferroni",
    ],
    metrics: [
      { label: "Seeds", value: "30" },
      { label: "Metric", value: "PEHE" },
      { label: "Estimators", value: "4" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/causal-representation-learning",
    featured: true,
    accent: "accent",
  },
  {
    id: "agentguard",
    title: "AgentGuard — Control Plane for Agentic Payments",
    category: "Alignment",
    tagline: "AI proposes, deterministic systems control the money.",
    description:
      "A runtime authorization layer that sits between AI agents and payment systems. As agentic workflows replace the classic user→merchant→payment flow, agents can interpret requests and initiate payments — but shouldn't hold unrestricted money-moving authority. AgentGuard enforces bounded delegated authority: the LLM only proposes, while a deterministic policy engine validates every purchase against user permissions and live merchant state before execution.",
    field: "Agentic AI Safety · Authorization · Guardrails",
    application:
      "The missing guardrail for agentic commerce — letting AI agents transact on a user's behalf without handing them a blank cheque. The same 'propose vs. authorize' split applies wherever an autonomous agent touches money, infrastructure, or other high-stakes actions.",
    stack: ["Python", "FastAPI", "Pydantic", "Gemini", "React", "Razorpay", "Pytest"],
    highlights: [
      "Separates proposal (LLM) from authorization (deterministic policy engine)",
      "Authority envelopes cap amounts and allowed merchants/products",
      "Pre-payment revalidation catches price/inventory changes before execution",
      "Explicit transaction state machine + HMAC webhook verification & idempotency",
      "Treats merchant/product content as untrusted — prompt-injection aware",
    ],
    metrics: [
      { label: "Authority", value: "Bounded" },
      { label: "Control", value: "Deterministic" },
      { label: "Stage", value: "Prototype" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/Agentic-Commerce-Control-Plane",
    featured: true,
    accent: "primary",
  },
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
      "Evaluation",
    ],
    highlights: [
      "Parameter-efficient LoRA / QLoRA tuning of 7B LLaMA models",
      "End-to-end: data prep → instruction tuning → eval → merge → serve",
      "~85% domain accuracy with ~60% less compute than full fine-tuning",
      "Automated evaluation harness for regression tracking",
    ],
    metrics: [
      { label: "Domain Accuracy", value: "~85%" },
      { label: "Compute Saved", value: "~60%" },
      { label: "Base Model", value: "7B" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/llm-post-training-domain-adaptation",
    liveUrl: "https://huggingface.co/spaces/Sri-28/llm-post-training-demo",
    featured: true,
    accent: "primary",
  },
  {
    id: "hybrid-doc-qa",
    title: "Hybrid AI Document Q&A",
    category: "RAG",
    tagline: "Dense + sparse retrieval, fused with Reciprocal Rank Fusion.",
    description:
      "A RAG pipeline with genuine hybrid retrieval — dense sentence-transformer embeddings in a FAISS IVFFlat index and sparse BM25 — fused via Reciprocal Rank Fusion and answered by a Flan-T5 seq2seq model. Multi-format loading (TXT/MD/PDF/DOCX), sentence-boundary chunking with overlap, index persistence, and a real evaluation harness that scores dense-only vs. hybrid on MRR / Recall@K / Precision@K.",
    field: "Information Retrieval · RAG · Search Engineering",
    application:
      "Powers accurate knowledge search over large document sets — research libraries, internal wikis, technical manuals — where exact-term queries like error codes and model numbers need BM25 alongside semantic search.",
    stack: [
      "Python",
      "sentence-transformers",
      "FAISS IVFFlat",
      "BM25",
      "RRF",
      "Flan-T5",
      "pdfplumber",
      "python-docx",
    ],
    highlights: [
      "Hybrid retrieval: dense (sentence-transformers) + sparse (BM25)",
      "Reciprocal Rank Fusion — scale-free rank fusion over both retrievers",
      "IVFFlat cut mean query latency ~65–70% while keeping ≥95% of exact top-5",
      "Evaluation harness scores dense vs. hybrid on MRR / Recall@K / Precision@K",
    ],
    metrics: [
      { label: "Latency", value: "−65–70%" },
      { label: "Recall Kept", value: "≥95%" },
      { label: "Fusion", value: "RRF" },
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
      "A full-stack document Q&A web app (React + FastAPI). Upload a PDF or paste text, ask questions in chat, and get an answer with the source passage shown underneath. Retrieval is a lightweight hybrid of BM25 + FAISS cosine over TF-IDF vectors — no heavyweight model, so it runs with zero credentials and gracefully falls back to extractive answers when no LLM key is set. A live dashboard reads SQLite for total questions, median latency and thumbs-up rate.",
    field: "Applied AI · Full-Stack Engineering · Product",
    application:
      "A blueprint for shipping AI document assistants as real products — support portals, SaaS knowledge tools — where source attribution, feedback and usage telemetry drive trust and iteration.",
    stack: ["React", "Vite", "FastAPI", "BM25", "FAISS", "TF-IDF", "SQLite", "Docker", "pytest", "GitHub Actions"],
    highlights: [
      "Shipped & live: containerized, CI-gated on every push, tested end-to-end",
      "Hybrid BM25 + FAISS-over-TF-IDF retrieval — runs with zero credentials",
      "Answers show the exact source passage; 👍/👎 feedback loop",
      "Live SQLite-backed telemetry dashboard (questions, latency, approval)",
    ],
    metrics: [
      { label: "Status", value: "Live" },
      { label: "CI", value: "On push" },
      { label: "Answers", value: "Cited" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/docuask",
    liveUrl: "https://docuask-production-c732.up.railway.app",
    featured: true,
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
    id: "sensor-telemetry-forecasting",
    title: "Sensor Telemetry Forecasting",
    category: "Forecasting",
    tagline: "An honest baseline-vs-deep-learning shootout on real IoT telemetry.",
    description:
      "Multivariate sensor/IoT telemetry forecasting 60 minutes ahead on the UCI Appliances Energy dataset. Benchmarks a TCN, an LSTM, ARIMA and a naive-persistence baseline on identical test timestamps — and reports the honest result: the TCN wins only marginally over ARIMA. The real work is the leakage controls (chronological split, shift(1) features, train-only scaler) that make the comparison trustworthy.",
    field: "Time-Series · Classical ML vs. Deep Learning",
    application:
      "The template for any real forecasting problem — demand, energy, sensor health — where the job is to prove a deep model actually beats a cheap classical baseline before you pay to run it.",
    stack: ["PyTorch", "statsmodels", "ARIMA", "TCN", "pandas", "Streamlit"],
    highlights: [
      "TCN vs. LSTM vs. ARIMA vs. naive — identical test timestamps",
      "Honest finding: TCN edges ARIMA by only ~2% RMSE",
      "Explicit leakage controls (chronological split, shift(1), train-only scaler)",
      "Live Streamlit app to scrub the held-out window vs. actuals",
    ],
    metrics: [
      { label: "Best RMSE", value: "79.84" },
      { label: "Horizon", value: "60 min" },
      { label: "Models", value: "4" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/sensor-telemetry-forecasting",
    liveUrl: "https://sensor-telemetry-forecasting-bysri.streamlit.app",
    accent: "primary",
  },
  {
    id: "tcn-shap-thesis",
    title: "Explainable Deep Learning for VLC-Based Medical Body Sensor Networks",
    category: "Research",
    tagline: "Accepted first-author Springer paper — TCN channel estimation, SHAP attributions & Double DQN adaptive modulation.",
    description:
      "Developed a two-stage framework (channel estimation and adaptive modulation) for 6G hospital VLC medical body sensor networks (Accepted, Springer — 1st Int'l Conference on Thermal, Manufacturing & Design, AI/ML Track, Dec. 2026). Benchmarked seven models across five seeds with paired Wilcoxon / t-tests, achieving 0.665 dB path-loss RMSE with TCN, physically consistent per-sensor LOS/NLOS SHAP attributions, and a BER-constrained Double DQN stage with 7% throughput improvement over tabular Q-learning.",
    field: "Explainable AI · Deep Learning · Reinforcement Learning",
    application:
      "Trustworthy, interpretable wireless channel modeling and adaptive modulation for safety-critical 6G hospital body-sensor networks.",
    stack: ["Python", "PyTorch", "TCN", "Double DQN", "SHAP", "LSTM/GRU", "Wilcoxon / t-test"],
    highlights: [
      "Accepted First-Author paper at Springer (Dec. 2026, AI/ML Track)",
      "Benchmarked 7 models across 5 seeds — best path-loss RMSE of 0.665 dB with TCN",
      "SHAP identifies physically consistent per-sensor LOS/NLOS feature attributions",
      "BER-constrained Double DQN adaptive M-PAM modulation (+7% throughput over tabular Q-learning)",
    ],
    metrics: [
      { label: "Best RMSE", value: "0.665 dB" },
      { label: "Throughput", value: "+7%" },
      { label: "Venue", value: "Springer" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/TCN_SHAP_VLC_MBSN_Thesis-Implementation",
    featured: true,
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
  {
    id: "ml-cpu-branch-predictor",
    title: "ML CPU Branch Predictor",
    category: "ML Systems",
    tagline: "Framing CPU branch prediction as a machine-learning problem.",
    description:
      "An exploratory project that applies machine learning to CPU branch prediction — the classic computer-architecture problem of guessing which way a conditional branch will go so the processor pipeline can keep running without stalls. It treats branch outcomes as a sequence-prediction task and sits at the intersection of applied ML and low-level systems.",
    field: "Machine Learning · Computer Architecture",
    application:
      "Branch prediction is fundamental to CPU performance — better predictors mean fewer pipeline stalls. Framing it as an ML problem explores how learned models stack up against the classical hardware predictors baked into modern processors.",
    stack: ["Python", "Machine Learning", "Computer Architecture"],
    highlights: [
      "Applies ML models to the branch-prediction problem",
      "Explores learned predictors vs. classical hardware schemes",
      "Bridges machine learning and low-level computer architecture",
    ],
    githubUrl: "https://github.com/Sriyansh-28/ML-CPU-Branch-Predictor",
    accent: "primary",
  },
];

export const PROJECT_FILTERS = [
  "All",
  "Alignment",
  "Post-Training",
  "RAG",
  "LLM Ops",
  "Forecasting",
  "Research",
  "Analytics",
  "ML Systems",
] as const;

/* -------------------------------------------------------------------------- */
/*                                Tech Stack                                  */
/* -------------------------------------------------------------------------- */

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: Code2,
    skills: ["Python", "SQL", "Bash", "OOP"],
  },
  {
    id: "ml-graphs",
    title: "ML & Graphs",
    icon: Network,
    skills: [
      "PyTorch",
      "Hugging Face Transformers",
      "Sentence-Transformers (BGE)",
      "NetworkX",
      "XGBoost",
      "Scikit-Learn",
      "NumPy",
      "Pandas",
    ],
  },
  {
    id: "ai-memory-rag",
    title: "AI, Memory & RAG",
    icon: Brain,
    skills: [
      "LLMs",
      "Agentic Memory Consolidation",
      "GraphRAG",
      "Hybrid Retrieval (BM25 + Dense RRF)",
      "FAISS",
      "LoRA/PEFT",
      "LangChain",
    ],
  },
  {
    id: "deep-learning-rl",
    title: "Deep Learning & RL",
    icon: Sparkles,
    skills: [
      "Bi-Encoders",
      "Multilingual Cross-Encoders",
      "TCN",
      "LSTM/GRU",
      "DQN/Double DQN",
      "SHAP Explainability",
    ],
  },
  {
    id: "evaluation-rigor",
    title: "Evaluation & Rigor",
    icon: FlaskConical,
    skills: [
      "Behavioral User Simulation",
      "LLM-as-a-Judge & Human Audit",
      "Wilcoxon / t-test",
      "Multi-seed Ablations",
    ],
  },
  {
    id: "systems-gpu",
    title: "Systems & GPU",
    icon: Cpu,
    skills: [
      "Next.js 15",
      "RAPIDS cuDF",
      "CuPy",
      "CUDA",
      "NVIDIA H100 (MIG)",
      "PBS Scheduling",
      "Linux HPC",
      "Git",
      "Pytest",
      "Vitest",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                 Research                                   */
/* -------------------------------------------------------------------------- */

export const PUBLICATIONS: Publication[] = [
  {
    title: "Explainable Deep Learning for VLC-Based Medical Body Sensor Networks",
    status: "Accepted · First Author",
    venue: "Springer — 1st International Conference on Thermal, Manufacturing & Design (AI/ML Track)",
    date: "Dec. 2026",
    description:
      "Developed a two-stage framework (channel estimation and adaptive modulation) for 6G hospital VLC sensor networks; benchmarked seven models across five seeds (paired Wilcoxon / t-test), achieving a best path-loss RMSE of 0.665 dB with TCN. Applied SHAP for physically consistent per-sensor LOS/NLOS attributions and designed a BER-constrained Double DQN stage for adaptive M-PAM modulation, achieving 7% throughput improvement over tabular Q-learning.",
  },
  {
    title: "Stress Detection Based on Naive Bayes Algorithm",
    status: "Peer Reviewed · First Author",
    venue: "IJRASET — International Journal for Research in Applied Science & Engineering Technology",
    date: "Apr. 2023",
    description:
      "Implemented a Naïve Bayes-based ML model for stress detection, including data preprocessing, feature extraction, and classification of physiological datasets.",
  },
];

/* -------------------------------------------------------------------------- */
/*                               Achievements                                 */
/* -------------------------------------------------------------------------- */

export const STATS: Stat[] = [
  {
    id: "ml-challenge",
    label: "Amazon ML Challenge 2026",
    value: 206,
    prefix: "Rank #",
    description: "Top 0.23% among 90,000 teams with a best leaderboard score of 0.988295 (F0.5).",
  },
  {
    id: "summer-school",
    label: "Amazon ML Summer School",
    value: 3000,
    prefix: "Top ",
    description:
      "Selected from 1,34,421 registrations with an official Letter of Acknowledgement from Amazon.",
  },
  {
    id: "hack4hack",
    label: "Hack4Hack 2026 (R1 / R2)",
    value: 12,
    prefix: "Rank #",
    description:
      "12th of 1,000+ teams in Round 1 and 21st of 631 teams (top 3.3%) in Round 2 as Team Lead.",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "amazon-ml-challenge-2026",
    title: "Amazon ML Challenge 2026",
    organization: "Amazon",
    badge: "Top 0.23%",
    highlight: "Rank 206 / 90,000 teams · 0.988295 F0.5",
    description:
      "Ranked 206 among 90,000 competing teams nationally, achieving a best leaderboard score of 0.988295 (macro F0.5) on large-scale multilingual business entity resolution.",
    tags: ["Entity Resolution", "H100 GPU", "XGBoost + E5"],
    accent: "primary",
  },
  {
    id: "amazon-ml-summer-school-2026",
    title: "Amazon ML Summer School 2026",
    organization: "Amazon",
    badge: "Top ~2.2%",
    highlight: "3,000 / 1,34,421 registrations",
    description:
      "Selected among 3,000 participants from 1,34,421 registrations and received an official Letter of Acknowledgement from Amazon for completing the program.",
    tags: ["Deep Learning", "Sequential Decision Making", "Letter of Acknowledgement"],
    accent: "accent",
  },
  {
    id: "hack4hack-2026",
    title: "Hack4Hack 2026 ML Challenge",
    organization: "Team Lead",
    badge: "Top 3.3% (R2)",
    highlight: "Rank 12 / 1,000+ (R1) · Rank 21 / 631 (R2)",
    description:
      "Led the team to 12th place among 1,000+ teams in Round 1 (exoplanet light-curve classification) and 21st among 631 teams (top 3.3%) in Round 2 (SETI radio-signal classification).",
    tags: ["Team Lead", "Exoplanet Classification", "SETI Signals"],
    accent: "primary",
  },
  {
    id: "meta-global-ai-hackathon",
    title: "Meta Global AI Developer Hackathon",
    organization: "Meta",
    badge: "Global Selection",
    highlight: "Selected among 20,000 applicants globally",
    description:
      "Selected to compete in the Meta Global AI Developer Hackathon out of 20,000 applicants worldwide.",
    tags: ["Global Cohort", "AI Systems", "Hackathon"],
    accent: "accent",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  GitHub                                    */
/* -------------------------------------------------------------------------- */

export const REPOS: Repo[] = [
  {
    name: "memory-lab",
    description:
      "Long-term memory consolidation & evaluation harness for LLM assistants (NetworkX entity-graph + BM25/BGE RRF + Next.js 15 live inspector) — 92.5% accuracy under a 4k token budget.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/memory-lab",
    topics: ["agentic-memory", "graphrag", "nextjs"],
  },
  {
    name: "multilingual-entity-resolution-h100",
    description:
      "Amazon ML Challenge 2026 — GPU business entity resolution across 1.73M records (US, India, France): n-gram bi-encoders, multilingual-e5 cross-encoders, stacked XGBoost (LB 0.988295).",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/multilingual-entity-resolution-h100",
    topics: ["entity-resolution", "nvidia-h100", "xgboost"],
  },
  {
    name: "TCN_SHAP_VLC_MBSN_Thesis-Implementation",
    description:
      "Accepted Springer paper — Explainable Deep Learning (TCN + SHAP) and BER-constrained Double DQN adaptive modulation for 6G hospital VLC body sensor networks.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/TCN_SHAP_VLC_MBSN_Thesis-Implementation",
    topics: ["explainable-ai", "double-dqn", "tcn"],
  },
  {
    name: "alignment-invariants",
    description:
      "Pre-registered study of whether alignment-relevant LLM behaviors (self-correction) stay stable under task difficulty and behavioral pressure — with a reproducible, cached evaluation harness.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/alignment-invariants",
    topics: ["ai-alignment", "llm-evaluation", "safety"],
  },
  {
    name: "Agentic-Commerce-Control-Plane",
    description:
      "AgentGuard — a deterministic runtime control plane for agentic payments. The LLM proposes; a policy engine authorizes, enforcing bounded delegated authority before any money moves.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/Agentic-Commerce-Control-Plane",
    topics: ["agentic-ai", "safety", "guardrails"],
  },
  {
    name: "causal-representation-learning",
    description:
      "Reproducible CATE benchmark — S/T/X-learners vs. a TARNet-style neural model on IHDP and a controlled synthetic DGP, with a 30-seed statistical protocol.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/causal-representation-learning",
    topics: ["causal-inference", "representation-learning", "research"],
  },
];

export const GITHUB_STATS = [
  { label: "Public Repositories", value: "23" },
  { label: "Primary Language", value: "Python" },
  { label: "Focus", value: "AI / LLMs" },
  { label: "Contributions", value: "Active" },
];
