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
import COMMIT_ACTIVITY from "@/constants/commit-activity.json";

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
    title: "Research & Engineering Projects",
    organization: "Independent & Open Source",
    description:
      "Tested entity-graph memory for LLM assistants against RAG (92.5% vs. 77.5% on 40 probes), built an H100 entity-resolution pipeline over 1.73M records (0.9895 validation macro F0.5), and deployed a failure detector for a metro compressor where a one-line rule beat the model on false alarms.",
    tags: ["LLM Evaluation", "NVIDIA H100", "Applied ML"],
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
    tagline: "Does consolidated graph memory beat simpler baselines when a user changes their mind? In a small run, yes.",
    description:
      "Built an evaluation harness and a consolidated entity-graph memory system, then compared four memory systems on the same 40 probes over 60 simulated sessions, each with a 4,000-token budget. Merging aliases and marking outdated facts as superseded on a NetworkX MultiDiGraph reached 92.5% accuracy, against 77.5% for hybrid BM25+BGE RAG and 65.0% for full history. With two simulated users the comparison is underpowered (Wilcoxon p = 0.18), and plain RAG was better on preferences that never changed. Includes a seeded temporal user simulator with realization/leak checks, a surface-form + LLM-judge audit pipeline, and a stateless Next.js 15 live memory inspector backed by shared Python/TypeScript graph fixtures.",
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
      "92.5% on 40 probes over 60 sessions vs. 77.5% hybrid BM25+BGE RAG & 65.0% full history",
      "Deterministic alias union-merging & temporal supersession lift cross-alias recall from 37.5% to 87.5% (+50.0 pp)",
      "100% on changed-preference and stale-fact probes (RAG: 87.5% and 75%), but RAG wins on unchanged preferences, 93.8% to 87.5%",
      "Seeded temporal user simulator, surface-form + LLM-judge audit, and live Next.js 15 memory inspector",
    ],
    metrics: [
      { label: "Eval Accuracy", value: "92.5%" },
      { label: "Cross-Alias Lift", value: "+50.0 pp" },
      { label: "Probes per System", value: "40" },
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
      "Built an NVIDIA H100 GPU pipeline matching 1.73M business records across the US, India, and France using n-gram bi-encoders, XGBoost stacking, and a stage-2 model — achieving 0.9895 macro F0.5 on validation (99.86% precision). XGBoost pruning and pre-filtering reduced candidate pairs from 86.6M to 6.6M (12.6×) with the pruner keeping 98.8% of true matches on validation, and confident pseudo-labeling adapted multilingual-e5 cross-encoders to an unlabeled French split (implied French F0.5: 0.86 → 0.93), and the team submission, which merged this pipeline with a teammate's system, scored 0.988295 on the leaderboard (Rank 206 / 90,000 teams in Amazon ML Challenge 2026).",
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
      "Matches 1.73M records across US, India & France at 0.9895 validation macro F0.5 (99.86% precision)",
      "12.6× candidate pruning (86.6M → 6.6M pairs) with 98.8% true-match recall via XGBoost pre-filtering",
      "Pseudo-label adaptation of multilingual-e5 cross-encoders lifts unlabeled French F0.5 from 0.86 to 0.93",
      "0.988295 leaderboard score as a team ensemble with a teammate's system (Top 0.23% of 90k teams)",
    ],
    metrics: [
      { label: "Validation F0.5", value: "0.9895" },
      { label: "Pair Pruning", value: "12.6×" },
      { label: "Team LB Score", value: "0.988295" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/multilingual-entity-resolution-h100",
    featured: true,
    accent: "accent",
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
    id: "agent-crash-lab",
    title: "Agent Crash Lab — What Happens When an AI Agent Dies Mid-Task",
    category: "LLM Ops",
    tagline: "Kill an agent right after it acts, resume it, and it acts again: 51 of 51 cases.",
    description:
      "A test bench that kills CrewAI and Strands agents partway through a task, restarts them with the framework's own resume feature, and counts repeated and lost actions from a ledger the framework never touches. When the process was killed right after an action, the resumed run did it again in all 51 cases, not counting repeats the docs already describe. I also tested whether a clearer crash message stops a model from refunding twice. With a check tool available, the new message cut repeat refunds from 27 to 0 of 30 on a small Qwen model, but only from 30 to 23 of 30 on a small Llama model. The crash runs use a scripted model, and the message test covers one kind of task.",
    field: "Agent Reliability · Fault Injection · LLM Behavioral Evaluation",
    application:
      "Agents that issue refunds, send messages or place orders, where a crash and restart must not do the same thing twice.",
    stack: ["Python", "CrewAI", "Strands Agents", "SQLite", "Docker", "Ollama", "pytest"],
    highlights: [
      "Kills the process at every step, before the action, after it and after the save, and again during the resume",
      "A stable-key helper removed repeats at those three points, but not when the crash lands before the key is saved (89 of 118 repeated)",
      "Measured a CrewAI SIGTERM deadlock: stuck in 5 of 20 runs when the signal was timed for the worst moment",
      "Builds on earlier crash tests and bug reports by others, which the README credits",
    ],
    metrics: [
      { label: "Repeated After Crash", value: "51 / 51" },
      { label: "Qwen Repeat Refunds", value: "27 → 0" },
      { label: "Llama Repeat Refunds", value: "30 → 23" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/agent-crash-lab",
    liveUrl: "https://sriyansh-28.github.io/agent-crash-lab/",
    liveLabel: "Results",
    featured: true,
    accent: "accent",
  },
  {
    id: "causal-representation-learning",
    title: "Causal Representation Learning for Treatment Effects",
    category: "Research",
    tagline: "Do learned representations actually beat classic causal ML? A fair-fight benchmark.",
    description:
      "A reproducible benchmark asking whether neural representation learning improves heterogeneous treatment-effect (CATE) estimation over classic meta-learners (S/T/X-learners) — on the semi-synthetic IHDP dataset and a controlled synthetic data-generating process where confounding strength and treatment imbalance are dialed independently. It depends on the data. On the synthetic data, with equal tuning budgets, a tuned X-Learner matches or beats a TARNet-style neural model, and an apparent 'neural wins under high confounding' effect vanished. On IHDP the neural model wins (PEHE 1.40 vs. 3.75).",
    field: "Causal Inference · Representation Learning · Experimental Rigor",
    application:
      "The evaluation discipline behind uplift modeling and individualized decisions — who actually benefits from a treatment, offer, or intervention — used across healthcare, economics and policy, with honest testing of when the heavier model is even worth it.",
    stack: ["Python", "PyTorch", "XGBoost", "scikit-learn", "NumPy", "pandas"],
    highlights: [
      "Four CATE estimators: S/T/X-learners vs. a TARNet-style neural model",
      "IHDP + a controlled synthetic DGP with tunable confounding & imbalance",
      "Equal tuning budgets: the X-Learner matches or beats the neural model on synthetic data, and loses on IHDP",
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
    id: "machine-monitor",
    title: "Machine Monitor — Failure Detection on a Metro Compressor",
    category: "ML Systems",
    tagline: "A one-line rule caught as many failures as my model with fewer false alarms, so the rule shipped.",
    description:
      "A service that stores sensor readings, notices when a machine starts to fail and opens an alert that says why. On seven months of real readings from a metro train's air compressor (MetroPT-3), I compared a one-line rule with a multivariate model, using rules for success that I wrote down before scoring. Both caught all four reported air leaks; the rule raised 8 false alarms, the model 12. Three of the rule's four alerts opened after the failure had begun, so it detects failures early rather than predicting them.",
    field: "Anomaly Detection · Time Series · ML Systems",
    application:
      "Condition monitoring for equipment, where late, repeated and missing data break more systems than the model does.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "pytest", "Vercel"],
    highlights: [
      "Success criteria fixed before scoring; four failures reported as counts, never a percentage",
      "Training and the live service share one set of feature code",
      "Repeated, late or shuffled readings end in exactly the same rows as a clean replay",
      "CI rebuilds every published result from the original data and fails if a number changes",
    ],
    metrics: [
      { label: "Failures Caught", value: "4 of 4" },
      { label: "Rule: False Alarms / Wk", value: "0.58" },
      { label: "Model: False Alarms / Wk", value: "0.87" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/machine-monitor",
    liveUrl: "https://machine-monitor-teal.vercel.app",
    featured: true,
    accent: "accent",
  },
  {
    id: "seti-signals",
    title: "SETI Signal Classification — Hack4Hack 2026",
    category: "Research",
    tagline: "Trained on one radio telescope, tested on another.",
    description:
      "Our team's Round 2 entry: sort radio telescope observations into nine classes, with training data from Green Bank and test data from the noisier Parkes telescope. Early gains in cross-validation did nothing on the leaderboard. Measuring the shift between the telescopes, then simulating Parkes-like noise in training, moved the score. The final models combine physics features, CNNs and a stacked ensemble.",
    field: "Signal Classification · Domain Shift · Ensembling",
    application:
      "Any model trained on one instrument and used on another, such as sensors, scanners or microphones.",
    stack: ["Python", "PyTorch", "LightGBM", "NVIDIA A100", "PBS"],
    highlights: [
      "Public macro-F1 0.8802, 21st of 631 teams, as Team Lead",
      "Measured the shift first: Parkes noise is 1.31× Green Bank's, and drift slopes are 0.64×",
      "Drift-track search, pulsar de-dispersion and scintillation features fed to LightGBM and CNNs",
      "Uploads that did not help are listed in the README too",
    ],
    metrics: [
      { label: "Public Macro-F1", value: "0.8802" },
      { label: "Classes", value: "9" },
      { label: "Rank", value: "21 / 631" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/hack4hack-r2-signal-hunters",
    featured: true,
    accent: "primary",
  },
  {
    id: "responsible-ai",
    title: "Responsible AI & AI Ethics",
    category: "Alignment",
    tagline: "Formal grounding in AI ethics, fairness, and responsible deployment.",
    description:
      "Alongside building AI systems, I've invested in the ethics and governance side of the field — how to deploy models responsibly, weigh fairness and transparency, and reason about the societal impact of AI. I completed the University of Helsinki's Ethics of AI course, which can be verified online, and a course on responsible use of AI in education.",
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
    liveUrl: "https://agentguard-ochre.vercel.app",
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
    id: "llm-gateway",
    title: "LLM Gateway with a Release Gate",
    category: "LLM Ops",
    tagline: "Blocks a routing change if it might make answers worse.",
    description:
      "One OpenAI-compatible API in front of several LLM providers, with fallback, budgets per key and a record of every call. The part I built it for is the gate: moving a job to a cheaper model has to pass a paired bootstrap on 160 recorded cases before release. The cases are written, but no replies from real models are recorded yet, so for now the gate blocks every change to those routes.",
    field: "LLM Evaluation · Statistical Testing · Backend",
    application:
      "Teams that switch models to save money and want evidence that answers did not get worse.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
    highlights: [
      "A change passes only if the data rules out a drop of 5 points or more, including with a provider down",
      "Cases are scored by code, not by another LLM",
      "Private requests never reach a provider that may use what it is sent",
      "Adds 8.8 ms (median, one caller); at 50 callers calls queue and it adds 320 ms",
    ],
    metrics: [
      { label: "Eval Cases", value: "160" },
      { label: "Max Drop Allowed", value: "< 5 pts" },
      { label: "Added Latency", value: "8.8 ms" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/llm-gateway",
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
    id: "ml-cpu-branch-predictor",
    title: "ML CPU Branch Predictor",
    category: "ML Systems",
    tagline: "A learned perceptron against the predictors CPUs actually use.",
    description:
      "Compares a PyTorch perceptron branch predictor with the classical 2-bit and gshare predictors under the same online protocol: predict first, then learn from the outcome. On a held-out part of a 200,000-branch synthetic trace, the perceptron mispredicts 31.3 times per 1,000 instructions, against 49.6 for 2-bit and 56.8 for gshare. The trace is generated, not recorded from a real CPU.",
    field: "Machine Learning · Computer Architecture",
    application:
      "Branch prediction decides how often a CPU pipeline stalls. The same online, leak-free setup fits any problem where a model has to predict before it sees the answer.",
    stack: ["Python", "PyTorch", "pytest", "YAML configs", "GitHub Actions"],
    highlights: [
      "Perceptron: 84.4% accuracy vs. 75.2% (2-bit) and 71.6% (gshare)",
      "About 37% fewer mispredictions per 1,000 instructions than 2-bit",
      "All predictors share one interface and one online evaluator",
      "Explains why gshare loses to 2-bit on this loop-heavy trace",
    ],
    metrics: [
      { label: "MPKI", value: "31.3" },
      { label: "2-bit MPKI", value: "49.6" },
      { label: "Accuracy", value: "84.4%" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/ML-CPU-Branch-Predictor",
    accent: "primary",
  },
  {
    id: "docuask",
    title: "DocuAsk — Full-Stack Document Q&A",
    category: "RAG",
    tagline: "Upload a PDF, ask questions, see the passage each answer came from.",
    description:
      "A full-stack document Q&A web app (React + FastAPI). Upload a PDF or paste text, ask questions in chat, and get an answer with the source passage shown underneath. Retrieval is a lightweight hybrid of BM25 + FAISS cosine over TF-IDF vectors — no heavyweight model, so it runs with zero credentials and gracefully falls back to extractive answers when no LLM key is set. A dashboard reads SQLite for total questions, median latency and thumbs-up rate. Search quality has not been measured yet; an evaluation set is the next step.",
    field: "Applied AI · Full-Stack Engineering · Product",
    application:
      "A blueprint for shipping AI document assistants as real products — support portals, SaaS knowledge tools — where source attribution, feedback and usage telemetry drive trust and iteration.",
    stack: ["React", "Vite", "FastAPI", "BM25", "FAISS", "TF-IDF", "SQLite", "Docker", "pytest", "GitHub Actions"],
    highlights: [
      "One container that runs in 512 MB; CI tests it and measures its memory on every push",
      "Hybrid BM25 + FAISS-over-TF-IDF retrieval — runs with zero credentials",
      "Answers show the exact source passage; 👍/👎 feedback loop",
      "SQLite-backed telemetry dashboard (questions, latency, approval)",
    ],
    metrics: [
      { label: "Runs in", value: "512 MB" },
      { label: "CI", value: "On push" },
      { label: "Answers", value: "Sourced" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/docuask",
    accent: "accent",
  },
  {
    id: "rag-doc-qa",
    title: "RAG Document Question-Answering",
    category: "RAG",
    tagline: "Semantic search over your documents, with the source file shown for each answer.",
    description:
      "A retrieval-augmented generation pipeline that answers natural-language questions over custom document collections. Ingests PDF, DOCX, TXT, Markdown and CSV, chunks with overlap, embeds via Sentence-Transformers (all-MiniLM-L6-v2), indexes in FAISS, and grounds an LLM on the top-k passages to reduce hallucinations — all wrapped in a Streamlit app.",
    field: "NLP · Semantic Search · Vector Retrieval",
    application:
      "A ready-to-deploy research and support assistant — point it at any corpus and query it in plain language, with citations back to the source chunk. Runs locally as a Streamlit app.",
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
      "Multi-document indexing with source file references",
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
    title: "LLM Regression Test Runner",
    category: "LLM Ops",
    tagline: "Send the same questions to an LLM endpoint after every change and see what broke.",
    description:
      "A small Python runner that sends a fixed set of questions to an LLM or RAG endpoint, checks each answer for expected concepts, and writes a pass/fail CSV. Scoring is keyword overlap against a threshold, so it catches missing content, not subtle wording errors. It also runs with mock answers when no backend is up.",
    field: "LLM Evaluation · Regression Testing",
    application:
      "A quick check after a prompt, model or backend change: rerun the same cases and compare the reports.",
    stack: ["Python", "REST", "JSON test cases", "CSV reports"],
    highlights: [
      "Reusable test cases stored as JSON",
      "Keyword-overlap scoring with a per-case threshold",
      "CSV report with matched and missing keywords",
      "Command-line run, with a mock mode",
    ],
    metrics: [
      { label: "Scoring", value: "Keywords" },
      { label: "Cases", value: "JSON" },
      { label: "Reports", value: "CSV" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/Automated-Test-Evaluation-Pipeline-for-LLM-Systems",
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
    id: "stress-detection",
    title: "Stress Detection Using Machine Learning",
    category: "Research",
    tagline: "Published research — probabilistic stress detection with Naive Bayes.",
    description:
      "The machine-learning work behind my peer-reviewed IJRASET publication: a Naive Bayes classifier that detects stress from physiological data, covering preprocessing, feature extraction and classification. A compact, well-understood model applied to a meaningful health problem.",
    field: "Applied Machine Learning · Health · Classification",
    application:
      "A lightweight approach to early stress and well-being screening from physiological data — the kind of model that can run cheaply inside wellness apps or preventive-health tools.",
    stack: ["Python", "Scikit-learn", "Naive Bayes", "Pandas", "NumPy", "Jupyter"],
    highlights: [
      "Peer-reviewed and published in IJRASET (April 2023)",
      "Probabilistic Naive Bayes classifier",
      "Preprocessing and feature extraction on physiological data",
    ],
    metrics: [
      { label: "Status", value: "Published" },
      { label: "Model", value: "Naive Bayes" },
      { label: "Venue", value: "IJRASET" },
    ],
    githubUrl: "https://github.com/Sriyansh-28/Stress-Detection-Using-ML",
    accent: "accent",
  },
];

export const PROJECT_FILTERS = [
  "All",
  "Research",
  "Alignment",
  "ML Systems",
  "RAG",
  "LLM Ops",
  "Post-Training",
  "Forecasting",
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
      "Pre-registered Studies",
      "Causal Inference (CATE)",
      "Behavioral User Simulation",
      "LLM-as-a-Judge & Human Audit",
      "Wilcoxon / t-test",
      "Holm Correction",
      "Multi-seed Ablations",
    ],
  },
  {
    id: "systems-gpu",
    title: "Systems & GPU",
    icon: Cpu,
    skills: [
      "FastAPI",
      "PostgreSQL",
      "Docker",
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
    title:
      "Explainable Deep Learning for VLC-Based Medical Body Sensor Networks: Channel Estimation and Adaptive Modulation in 6G Healthcare",
    status: "Accepted & Presented · First Author",
    venue: "Springer — 1st International Conference on Thermal, Manufacturing & Design (AI/ML Track)",
    date: "Dec. 2026",
    description:
      "Developed a two-stage framework (channel estimation and adaptive modulation) for 6G hospital VLC sensor networks; benchmarked seven models across five seeds (paired Wilcoxon / t-test), achieving a best path-loss RMSE of 0.665 dB with TCN. Applied SHAP for physically consistent per-sensor LOS/NLOS attributions and designed a BER-constrained Double DQN stage for adaptive M-PAM modulation, achieving 7% throughput improvement over tabular Q-learning.",
    certificate: {
      name: "Certificate of Presentation",
      issuer: "iTMD 2026 · NIT Jalandhar",
      date: "12–13 Dec. 2026",
      url: "/certificates/itmd-2026-presentation.pdf",
      urlLabel: "View PDF",
    },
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
      "Four memory systems for LLM assistants compared on the same probes and a 4k token budget. Entity-graph memory 92.5%, hybrid RAG 77.5%, two simulated users.",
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
      "Amazon ML Challenge 2026 — GPU business entity resolution across 1.73M records (US, India, France): n-gram bi-encoders, multilingual-e5 cross-encoders, stacked XGBoost (team ensemble LB 0.988295).",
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
    name: "machine-monitor",
    description:
      "Failure detection on a metro train's air compressor. A one-line rule and a multivariate model caught the same four failures; the rule raised fewer false alarms, so it shipped.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/Sriyansh-28/machine-monitor",
    topics: ["anomaly-detection", "time-series", "fastapi"],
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
  { label: "Public Repositories", value: String(COMMIT_ACTIVITY.repos) },
  { label: "Commits, Last 12 Months", value: String(COMMIT_ACTIVITY.total) },
  { label: "Primary Language", value: "Python" },
  { label: "Focus", value: "ML & Evals" },
];
