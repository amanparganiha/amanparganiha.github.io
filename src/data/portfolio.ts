export const personalInfo = {
  name: "Aman Parganiha",
  title: "AI & Software Engineer",
  tagline: "AI & Software Engineer: production computer vision, LLM systems and ML research.",
  heroSub:
    "I build computer vision and LLM systems and take them through to production. At Janyu Tech I built the vision system that drives automated skimming on a live aluminium casting line.",
  photo: "/profile-480.webp",
  email: "aman.parganiha.16@gmail.com",
  location: "India",
  about: [
    "I'm a Robotics Programming Intern at Janyu Tech and an M.Tech student in Computer Science (AI/ML) at IIIT Naya Raipur. At Janyu Tech I took a computer vision system from an empty dataset to a live production line, where it replaced a physical sensor.",
    "I also build LLM applications end to end, from retrieval pipelines to multi-agent code generation. My thesis, LiveJEPA, rebuilds a streaming video-captioning method and tests its central claim against fair baselines. I care about evaluations that hold up and software that keeps running.",
  ],
  availability:
    "I'm currently available for freelance work, consulting, and full-time roles in AI/ML.",

  social: {
    github: "https://github.com/amanparganiha",
    linkedin: "https://www.linkedin.com/in/aman-parganiha-3397a5190/",
    leetcode: "https://leetcode.com/u/parganiha/",
    kaggle: "https://www.kaggle.com/amanparganiha",
  },
};

export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  highlights: string[];
  /** Route of an in-depth case study on this site, e.g. "/work/<slug>". */
  caseStudy?: string;
}

export const experiences: Experience[] = [
  {
    role: "Robotics Programming Intern",
    company: "Janyu Tech",
    location: "Mumbai, Maharashtra",
    period: "Aug 2026 – Present",
    description:
      "Built and deployed a real-time computer vision system on a client's aluminium casting line (Hindalco, Aditya Birla Group) that detects, localizes and tracks moulds on a moving conveyor to drive automated skimming. It replaced a physical sensor and runs live in production.",
    highlights: [
      "Curated the training data from live capture with near-duplicate removal (600+ hand-labelled frames across lighting conditions) and trained a YOLO11s-pose keypoint model in PyTorch: 0 missed detections, about 2.6 mm median position error and real-time inference at 12 FPS.",
      "Designed a custom evaluation metric (centre error) for model selection, because mAP50 (0.995) missed 10 px shifts.",
      "Productionized the model for 24/7 operation: model verification (SHA-256 checks before every start), homography calibration with OpenCV and automatic calibration drift detection, supervised auto-restart, health states and regression tests.",
      "Built a model monitoring dashboard (FastAPI, React) for live detections and completion rates, and led production failure analysis on site (camera drop-outs, frame-rate contention, calibration faults). Analysed 195 production cycles to find a counting bug.",
    ],
    caseStudy: "/work/mould-tracking-vision",
  },
  {
    role: "Machine Learning Intern",
    company: "FlyRank AI",
    location: "Remote",
    period: "Jul 2026 – Dec 2026",
    description:
      "Built and tested a model that finds the search pages earning fewer clicks than their Google position should, and turned its predictions into a queue of actions for editors.",
    highlights: [
      "Built the ML pipeline on anonymized Google Search Console data (45.8K pages, 34 clients, via DuckDB), with a leakage-safe time split (features from days 1 to 15, label from days 16 to 31) and leakage audits.",
      "Selected a Random Forest over Logistic Regression, a decision tree and Gradient Boosting with 5-fold GroupKFold cross-validation by client. On a pre-registered, run-once test month (50.9K pages, 44 clients) it beat the rule baseline on ROC AUC: 0.764 vs 0.727, bootstrap 95% CI +0.027 to +0.053.",
      "Turned predictions into a routed action playbook that kept 94% of the baseline's at-stake clicks while removing all 135 weak picks from the top 1,000, with retraining triggers for calibration drift.",
    ],
    caseStudy: "/work/ctr-opportunity-scoring",
  },
];

export interface Education {
  degree: string;
  school: string;
  period: string;
  details?: string;
}

export const education: Education[] = [
  {
    degree: "M.Tech in Computer Science and Engineering (AI/ML)",
    school: "IIIT Naya Raipur",
    period: "Aug 2025 – Aug 2027",
    details: "CGPA 8.0/10",
  },
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "Shri Shankaracharya Technical Campus, Bhilai",
    period: "Aug 2019 – Aug 2023",
    details: "CGPA 8.22/10",
  },
  {
    degree: "Higher Secondary (Class 12th), Science (Mathematics)",
    school: "Shakuntala Vidyalaya",
    period: "Mar 2017 – Mar 2018",
    details: "Percentage: 88.8%",
  },
];


export const skillCategories = [
  {
    category: "Languages",
    skills: ["Python", "C++", "SQL", "TypeScript", "JavaScript"],
  },
  {
    category: "Computer vision",
    skills: [
      "Ultralytics YOLO (Object Detection, Pose Estimation)",
      "OpenCV",
      "Real-Time Inference",
      "Object Tracking",
      "Camera Calibration",
    ],
  },
  {
    category: "Machine learning",
    skills: [
      "PyTorch",
      "Scikit-learn",
      "Transformers",
      "Diffusion Models",
      "Vision-Language Models",
      "Reinforcement Learning (PPO, A2C)",
      "Gradient Boosting",
      "NLP (NLTK, VADER)",
      "SHAP",
      "Model Evaluation",
      "Cross-Validation",
    ],
  },
  {
    category: "LLMs and generative AI",
    skills: [
      "RAG",
      "AI Agents",
      "Agentic Workflows",
      "LlamaIndex",
      "LangChain",
      "OpenAI API (Structured Outputs, Streaming)",
      "Prompt Engineering",
      "Embeddings",
      "Vector Databases (Qdrant)",
    ],
  },
  {
    category: "MLOps, data and backend",
    skills: [
      "FastAPI",
      "Docker",
      "Docker Compose",
      "AWS (EC2, S3)",
      "GitHub Actions",
      "CI/CD",
      "Model Monitoring",
      "Pandas",
      "NumPy",
      "DuckDB",
      "ETL Pipelines",
      "Feature Engineering",
      "PostgreSQL",
      "SQLite",
      "REST APIs",
      "Inngest",
      "Git",
    ],
  },
  {
    category: "Web and testing",
    skills: ["React", "Node.js", "Express", "Drizzle ORM", "Server-Sent Events", "pytest", "Vitest", "Playwright"],
  },
];

export interface Achievement {
  title: string;
  detail?: string;
  url?: string;
}

export const achievements: Achievement[] = [
  {
    title: "GATE CSE: Top 7.8%",
    detail:
      "Ranked in the top 7.8% of about 210,000 candidates nationwide, securing M.Tech (AI/ML) admission at IIIT Naya Raipur.",
  },
  {
    title: "200+ LeetCode problems solved",
    url: personalInfo.social.leetcode,
  },
];


export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  url?: string; // public verification / certificate link
}

// Newest first.
export const certifications: Certification[] = [
  {
    name: "Machine Learning Internship Certificate",
    issuer: "FlyRank AI",
    date: "Dec 2026",
    url: "https://internship.flyrank.ai/verify/FR-D11-DACF9-B47CA?first_name=AMAN",
  },
  {
    name: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic Education",
    date: "Jun 2026",
    url: "https://verify.skilljar.com/c/tj5rdbjc45mf",
  },
  {
    name: "Claude Code 101",
    issuer: "Anthropic Education",
    date: "Jun 2026",
    url: "https://verify.skilljar.com/c/omr6mvgupm5s",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic Education",
    date: "Jun 2026",
    url: "https://verify.skilljar.com/c/dofysvriaxdb",
  },
  {
    name: "Dynamic Programming Camp",
    issuer: "AlgoUniversity",
    date: "May 2026",
  },
  {
    name: "Technology Job Simulation",
    issuer: "Deloitte Australia (Forage)",
    date: "Dec 2025",
    url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_68eb4e199a5ed0f6bbc640af_1765782721374_completion_certificate.pdf",
  },
  {
    name: "5-Day AI Agents Intensive Course",
    issuer: "Google × Kaggle",
    date: "Dec 2025",
    url: "https://www.kaggle.com/certification/badges/amanparganiha/105",
  },
  {
    name: "Advanced Software Engineering Job Simulation",
    issuer: "Walmart USA (Forage)",
    date: "Oct 2025",
    url: "https://www.theforage.com/completion-certificates/prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_68eb4e199a5ed0f6bbc640af_1760258326676_completion_certificate.pdf",
  },
];


/** Filter labels on the Projects page, in display order. */
export const projectCategories = [
  "Generative AI",
  "NLP",
  "Computer Vision",
  "Data Science",
  "Research",
  "Reinforcement Learning",
  "Backend & Systems",
  "Tools",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  /** Every label the project belongs to; the Projects page filters on these. */
  categories: ProjectCategory[];
  techStack: string[];
  results: string;
  github?: string;
  demo?: string;
  /** A paper or written report, shown as a "Paper" button. */
  paper?: string;
  /** Route of an in-depth case study on this site, e.g. "/work/<slug>". */
  caseStudy?: string;
  /** Shown above the title on cards: what kind of work it was. */
  context?: string;
  /** The result in one plain sentence, for cards. */
  outcome?: string;
  /** Picture: a drawn figure ("/figures/<name>", see components/figures) or a
      file in public/ with its size ("/work/x.webp#1600x1000"). */
  cover?: string;
  /** What the picture shows. Figures describe themselves. */
  coverAlt?: string;
}

/** The home page's "Selected work", in order. The first one gets the wide card. */
export const featuredProjects = ["20", "21", "13", "12", "1", "14"];

// Display order. Ids are stable (the command palette deep-links /projects?p=<id>),
// so new projects take the next free id wherever they sit in the list.
export const projects: Project[] = [
  {
    id: "20",
    title: "Mould Tracking: Real-Time Vision for Robotic Skimming",
    context: "Janyu Tech, for Hindalco (Aditya\u00a0Birla\u00a0Group)",
    description:
      "Finds and tracks every mould on a moving casting-line conveyor, and tells the skimming robots when each one arrives and exactly where it sits.",
    outcome:
      "Live in production in place of a physical sensor, with 0\u00a0missed detections on the test sets and a 2.6\u00a0mm median position error.",
    cover: "/figures/mould-pipeline",
    longDescription:
      "Client work at Janyu Tech on an aluminium casting line at Hindalco (Aditya Birla Group). A YOLO11s-pose model finds the four corners of every mould in each camera frame, tracking follows each mould along the conveyor, a homography calibration turns pixels into millimetres, and a camera trigger tells the robots when and where to skim. I built the dataset from scratch, chose checkpoints with a custom centre-error metric, hardened the software for 24/7 use, and built the monitoring dashboard and admin panel the plant uses.",
    categories: ["Computer Vision", "Backend & Systems"],
    techStack: [
      "Python",
      "PyTorch",
      "Ultralytics YOLO11-pose",
      "OpenCV",
      "FastAPI",
      "SQLite",
      "React",
      "TypeScript",
    ],
    results:
      "0 missed detections on the test sets, 2.6 mm median position error and 0.8° angle error at 12 FPS, and 109 pytest and Playwright tests. The camera trigger replaced the line's physical sensor and runs live in production.",
    caseStudy: "/work/mould-tracking-vision",
  },
  {
    id: "13",
    title: "LiveJEPA: Selective Decoding for Streaming Video Captioning",
    context: "M.Tech thesis, in progress",
    description:
      "Rebuilds VL-JEPA's selective decoding from released models, then tests whether deciding when to caption really saves work.",
    outcome:
      "About 2.5× fewer decodes on clean streams, but no clear edge over a fair pooled baseline on predicted ones. I report both.",
    cover: "/figures/livejepa-quality",
    longDescription:
      "VL-JEPA has no public code or weights, so I rebuilt its streaming pipeline from released parts: a frozen V-JEPA 2 video encoder, a 29.9M-parameter predictor I trained to map video into SONAR's sentence space, and a selective-decoding layer that runs the 1.37B-parameter text decoder only when the meaning of the stream shifts. I then tested the idea against fair baselines with paired significance tests. A FastAPI web demo captions a video file or a webcam live, and every number in the repo comes with the command that reproduces it.",
    categories: ["Computer Vision", "Research"],
    techStack: [
      "Python",
      "PyTorch",
      "V-JEPA 2",
      "SONAR",
      "FastAPI",
      "Vision-Language Models",
    ],
    results:
      "Selective decoding saved decodes on clean, redundant streams (about 1.6× fewer on COIN steps and 2.5× on EgoExo4D keysteps) but not on dense ones. Against a fair pooled baseline, the gain on predicted streams came from averaging, not timing, so I replaced an earlier 9.9× headline with the corrected result. Predictor cosine rose from 0.667 to 0.846 with 9× more training clips.",
    // Add `github` back once the livejepa repository is public (it returns 404 to visitors).
    caseStudy: "/work/livejepa",
  },
  {
    id: "12",
    title: "SayShip: Multi-Agent Prompt-to-App Generator",
    context: "LLM agents",
    description:
      "Describe an app in plain English. SayShip plans it, writes the code file by file and runs it in a sandboxed preview with its own database.",
    outcome: "Build and runtime errors go back to a model to repair, and 77 automated tests run on a mock LLM.",
    cover: "/work/sayship/editor.webp#1600x1000",
    coverAlt: "The SayShip editor: the plan on the left, generated code in the middle, and the finished task board app running below it",
    longDescription:
      "A platform that turns a plain-English prompt into a running full-stack app. A planner agent writes a structured plan with OpenAI Structured Outputs, a writer agent streams each file over Server-Sent Events, an esbuild check blocks broken builds, and a repair pass feeds the compiler's file:line errors back to the model; runtime errors from the preview go to a fixer agent automatically. Untrusted generated code runs in an opaque-origin sandbox (an iframe without allow-same-origin, plus a CSP sandbox header) with a capability-keyed CRUD API per app, isolating it from platform sessions and data. Every generation is an immutable version, an atomic database lease allows one run per project, and apps can be published to a public URL, exported as a ZIP, or pushed to GitHub.",
    categories: ["Generative AI", "Backend & Systems"],
    techStack: [
      "TypeScript",
      "React 19",
      "Express 5",
      "PostgreSQL",
      "Drizzle ORM",
      "esbuild",
      "OpenAI API",
      "Playwright",
    ],
    results:
      "Covered by 67 Vitest/supertest and 10 Playwright end-to-end tests in GitHub Actions CI; a mock LLM provider lets the product and the full test suite run deterministically with no API key.",
    github: "https://github.com/amanparganiha/SayShip",
    caseStudy: "/work/sayship",
  },
  {
    id: "21",
    title: "CTR Opportunity Scoring: Which Pages to Fix First",
    context: "Internship capstone, FlyRank AI",
    description:
      "Finds the search pages that earn fewer clicks than their Google position should, and gives each one an action.",
    outcome:
      "On a sealed, pre-registered test month, the playbook kept 94% of the baseline's at-stake clicks and removed all 135 weak picks.",
    cover: "/figures/ctr-queues",
    longDescription:
      "Using pseudonymized Google Search Console data, I built one row per page per half-month: features from days 1 to 15, and a label from the rest of the month (CTR below the median for the page's position tier). A transparent rule, frozen before any model existed, was compared with a Random Forest on the same three inputs, chosen by client-grouped cross-validation. Everything was then frozen in a pre-registration file and run once on a sealed month. Leakage guards are asserted in the notebooks, including a planted leak that must push AUC to 1.0. The output is a routed action playbook (rewrite the title, improve ranking first, verify measurement, or monitor), framed as decision support, not a causal claim.",
    categories: ["Data Science", "Research"],
    techStack: [
      "Python",
      "scikit-learn",
      "DuckDB",
      "Pandas",
      "Random Forest",
      "Jupyter",
    ],
    results:
      "On the sealed June 2026 month, the model ranked the whole list better than the rule (ROC AUC 0.764 vs 0.727; client-bootstrap gain +0.037 [+0.027, +0.053]) but tied it at the top of the queue. The playbook kept 94% of the rule's at-stake clicks while removing all 135 weak picks from the top 1,000.",
    github: "https://github.com/amanparganiha/flyrank-ml-internship",
    paper: "https://amanparganiha.github.io/flyrank-ml-internship/",
    caseStudy: "/work/ctr-opportunity-scoring",
  },
  {
    id: "1",
    title: "Event-Driven RAG Agent: Document Ingestion and Q&A",
    context: "Retrieval-augmented generation",
    description:
      "Ingests multi-page PDFs in the background and answers questions from the text it retrieves, naming its sources.",
    outcome: "Ingestion is durable: when a step fails, only that step runs again, not the whole document.",
    cover: "/figures/rag-events",
    longDescription:
      "An event-driven RAG system with a FastAPI backend, a Streamlit chat UI, and Qdrant running in Docker. Ingestion is durable: Inngest runs it as separate steps that retry on their own, over LlamaIndex chunking, OpenAI embeddings and a Qdrant vector store. Chunking and embeddings are swappable, and answers come back grounded in the retrieved text, with their sources.",
    categories: ["Generative AI", "NLP", "Backend & Systems"],
    techStack: [
      "Python",
      "FastAPI",
      "Inngest",
      "LlamaIndex",
      "Qdrant",
      "OpenAI API",
      "Docker",
      "Streamlit",
    ],
    results:
      "Durable ingestion: steps retry on their own, re-uploading a file never duplicates it, and every answer is grounded in retrieved text with its sources.",
    github: "https://github.com/amanparganiha/Event-Driven-RAG-Agent",
    caseStudy: "/work/event-driven-rag",
    // The hosted demo is asleep and doesn't wake up. Once it runs again:
    // demo: "https://event-driven-rag-agent.streamlit.app/",
  },
  {
    id: "2",
    title: "Multimodal Credit Risk Analysis using SEC XBRL & NLP",
    description:
      "ETL pipeline that turns 41M+ raw SEC XBRL records into a credit-risk dataset of about 35,000 companies, with a benchmark of four models.",
    longDescription:
      "An end-to-end pipeline that turns 41M+ raw SEC XBRL records (2022–2024) into a dataset of about 35,000 companies with 47 engineered features: 34 financial and 13 from NLP (NLTK/VADER). Random Forest, Gradient Boosting, Logistic Regression, and SVM are compared on binary and multi-class credit-rating tasks, with per-feature-set evaluation and leakage checks.",
    categories: ["Data Science", "NLP"],
    techStack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "NLTK/VADER",
      "Streamlit",
    ],
    results:
      "Reached 97.9% binary / 93.8% multi-class accuracy on financial features; per-feature-set evaluation and leakage checks exposed an inflated multimodal result, which was discarded.",
    github: "https://github.com/amanparganiha/FDA-10-Multimodal-Credit-Risk-Analysis",
    // The hosted demo is asleep and doesn't wake up. Once it runs again:
    // demo: "https://multimodal-credit-risk-analysis.streamlit.app/",
  },
  {
    id: "14",
    title: "DDPM from Scratch: Denoising Diffusion in PyTorch",
    context: "Generative models",
    description:
      "The diffusion paper reimplemented in PyTorch without any diffusion library: noise schedule, UNet, training objective and sampler.",
    outcome: "A 1.6M-parameter model turns pure noise into recognizable clothes after about 45 minutes of training.",
    cover: "/work/ddpm-from-scratch/samples.webp#240x150",
    coverAlt: "Forty generated Fashion-MNIST images after 30 epochs: shirts, trousers, bags, shoes and dresses",
    longDescription:
      "A from-scratch implementation of DDPM (Ho et al., 2020) in PyTorch. The noise schedule, closed-form forward diffusion, noise-prediction (ε) training objective, and ancestral sampling loop are all written directly, along with a UNet denoiser that uses sinusoidal timestep embeddings and self-attention at low resolutions. Samples are drawn from an exponential moving average of the weights.",
    categories: ["Generative AI", "Computer Vision", "Research"],
    techStack: [
      "Python",
      "PyTorch",
      "Diffusion Models",
      "UNet",
      "Self-Attention",
    ],
    results:
      "On Fashion-MNIST, the 1.6M-parameter UNet generates recognizable samples after 30 epochs (about 45 minutes on an NVIDIA T1000), each from pure noise through the full 1000-step reverse process.",
    github: "https://github.com/amanparganiha/ddpm-from-scratch",
    caseStudy: "/work/ddpm-from-scratch",
  },
  {
    id: "3",
    title: "GreenCloudRL: Meta-RL for Energy-Efficient Cloud Scheduling",
    description:
      "Hierarchical reinforcement-learning scheduler for data centres, with SHAP explanations for its decisions.",
    longDescription:
      "A research framework that combines Hierarchical Reinforcement Learning (A2C + PPO), Meta-Learning (Reptile), and SHAP explainability to produce adaptive, interpretable, and energy-efficient cloud scheduling policies. Trained and evaluated on real Google and Alibaba cluster traces. A manuscript on this work has been submitted.",
    categories: ["Reinforcement Learning", "Research"],
    techStack: [
      "Python",
      "Reinforcement Learning",
      "PPO",
      "A2C",
      "Meta-Learning",
      "SHAP",
    ],
    results:
      "The hierarchical agent used about 14% less energy than a single-level RL agent on Google and Alibaba cluster traces, with SHAP explanations for its scheduling decisions.",
    github: "https://github.com/amanparganiha/GreenCloudRL",
  },
  {
    id: "15",
    title: "Keyway: AI-Personalized Password-Manager Onboarding",
    context: "LLM product",
    description:
      "An onboarding assistant that builds a setup plan for each user and keeps it in sync between the web and iPhone.",
    outcome: "The model can only choose from a fixed catalog of steps, and a rule-based planner takes over whenever it fails.",
    cover: "/work/keyway/plan.webp#1280x800",
    coverAlt: "A Keyway setup plan of eight steps, with a nudge that offers help on a failed password import",
    longDescription:
      "An AI-personalized onboarding assistant for a password manager. OpenAI structured outputs pick, order, and rewrite setup steps from a fixed catalog based on the user's role, tools, and security comfort, and a rule-based planner takes over when there's no consent, no key, a timeout, or bad output. Progress syncs between the Next.js web app and a native SwiftUI iPhone app in real time (Server-Sent Events over Redis pub/sub). Friction detection turns errors and stalls into just-in-time guides, and a help assistant answers from help articles, with passwords and secrets redacted before anything reaches the model. A team-admin flow adds bulk invites and an onboarding funnel with activation metrics.",
    categories: ["Generative AI", "Backend & Systems"],
    techStack: [
      "TypeScript",
      "Next.js",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "OpenAI API",
      "SwiftUI",
      "Playwright",
    ],
    results:
      "Tested at every layer: Vitest unit and integration tests against real Postgres and Redis, Playwright end-to-end journeys, and XCTest for the iOS app on a macOS CI runner.",
    github: "https://github.com/amanparganiha/keyway",
    caseStudy: "/work/keyway",
  },
  {
    id: "16",
    title: "CampusBridge: Multi-Tenant School Platform API",
    description:
      "Production-grade, multi-tenant REST API for schools, with three independent layers of tenant isolation.",
    longDescription:
      "A multi-tenant REST API for schools covering courses, sections, enrollments, grades, and payments. Tenant isolation works in three independent layers: composite tenant foreign keys, a Prisma extension that scopes every query, and PostgreSQL row-level security. Auth covers password and OIDC SSO sign-in, short-lived JWTs, rotating refresh tokens with reuse detection, and RBAC combined with ownership rules. Side-effecting requests accept idempotency keys, every change writes its audit row and an outbox event in the same transaction, and integrations include Stripe webhooks, S3 presigned uploads, and BullMQ background jobs. Under active development.",
    categories: ["Backend & Systems"],
    techStack: [
      "TypeScript",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "OIDC",
      "Docker",
    ],
    results:
      "Seats can't be oversold: a test fires 20 simultaneous enrollments at a 5-seat section and expects exactly 5 to succeed, and a suite aims every id-taking route at another school's records, expecting 404.",
    github: "https://github.com/amanparganiha/CampusBridge",
  },
  {
    id: "10",
    title: "Air Canvas: Real-Time Hand-Tracking Drawing",
    description:
      "Draw in the air with your finger: real-time hand tracking that runs entirely in the browser, with no backend.",
    longDescription:
      "A live, fully client-side computer-vision demo. A MediaPipe hand-landmark model streams 21 keypoints per frame from the webcam; on top of it I built the finger-state detection, a gesture classifier (point to draw, two fingers to move, dwell on a palette band to switch color), a One-Euro filter that smooths fingertip jitter into clean strokes, and a DPR-aware multi-canvas pipeline (mirrored video + persistent paint layer + per-frame skeleton overlay) with eraser, undo, and PNG export. Runs at interactive frame rates via the WebGL delegate and ships as a lazy-loaded route so it never affects the rest of the site.",
    categories: ["Computer Vision"],
    techStack: ["TypeScript", "React", "MediaPipe", "WebGL", "Canvas API", "Computer Vision"],
    results:
      "Runs in real time entirely in the browser with no server. Try it live, no install required.",
    demo: "/projects/air-canvas",
  },
  {
    id: "17",
    title: "Schema-Aware Table Retrieval for Text-to-SQL",
    description:
      "Ranks the database tables needed to answer a natural-language question, with no hosted LLM APIs anywhere in the pipeline.",
    longDescription:
      "Given a natural-language question and a database schema, the system returns a ranked list of the tables needed to answer it. The schema uses legacy abbreviations (tbl_ord_hdr, pay_trn, rfnd_log), so naive BM25 over table names fails outright. The pipeline expands abbreviations, runs BM25 over separate title and body fields, optionally adds a local bge-small sentence-transformer, and fuses the scores with max-normalization rather than RRF so score gaps survive. A graph stage then adds bridge tables on shortest paths between retrieved tables, plus the lookup tables they reference along foreign keys.",
    categories: ["NLP"],
    techStack: [
      "Python",
      "BM25",
      "Sentence Transformers",
      "Information Retrieval",
      "Graph Algorithms",
    ],
    results:
      "Precision 0.92, recall 1.00, and F1 0.95 averaged over the three published samples, using lexical and graph retrieval alone.",
    github: "https://github.com/amanparganiha/fipl-table-retrieval",
  },
  {
    id: "18",
    title: "Electricity Demand Forecasting",
    cover: "/projects/electricity-demand.webp#1600x557",
    coverAlt: "The dashboard's forecast load curve for one day: total demand and its split across three feeders",
    description:
      "Day-ahead load forecasts for every 10-minute block across three 132 kV grid feeders, served through a FastAPI control-room dashboard.",
    longDescription:
      "An end-to-end, containerized prototype that forecasts electricity demand for all 144 ten-minute blocks of the day across three 132 kV feeders on the Dhanbad, Jharkhand grid. EDA uncovered mixed date formats that silently turned 31,680 rows into missing values; routing each row to the right parser recovered a complete, gap-free series. One LightGBM model per feeder uses 31 leak-free features: calendar and cyclical encodings, Open-Meteo weather, a localized holiday calendar, and day-level lags. Built for the Exascale Deeptech & AI Data Science Developer Intern assignment.",
    categories: ["Data Science"],
    techStack: [
      "Python",
      "LightGBM",
      "Pandas",
      "Scikit-learn",
      "FastAPI",
      "Chart.js",
      "Docker",
    ],
    results:
      "Rolling-origin cross-validation (5 × 14-day folds): 4.9% MAPE on the largest feeder and 8.2% on the second; the volatile third feeder reaches 18.0%, a documented limitation.",
    github: "https://github.com/amanparganiha/ApuDemandForecasting",
    demo: "https://apu-forecast.onrender.com",
  },
  {
    id: "19",
    title: "Carbon Emissions Reporting Platform (GHG Protocol)",
    cover: "/projects/ghg.webp#1280x800",
    coverAlt: "The emissions dashboard on its sample data: totals by scope, a year-over-year chart and a breakdown by source",
    description:
      "Tracks and calculates Scope\u00a01\u00a0&\u00a02 greenhouse-gas emissions with versioned emission factors and an ESG analytics dashboard.",
    longDescription:
      "A containerized prototype for tracking, calculating, and visualizing an organization's greenhouse-gas emissions under the GHG Protocol, modelled on an integrated steel plant. Emission factors are versioned, and the calculation engine picks the factor whose validity window contains each activity's date, so restated prior years stay historically accurate; manual overrides are written to a full audit log. Analytics endpoints power an ESG dashboard with year-over-year totals by scope, emission intensity, source hotspots, and monthly trends. Built for the Exascale Deeptech & AI Data Science Developer Intern assignment.",
    categories: ["Backend & Systems", "Data Science"],
    techStack: [
      "Python",
      "FastAPI",
      "SQLAlchemy 2.0",
      "SQLite",
      "Chart.js",
      "Docker",
    ],
    results:
      "One container serves the API and the Chart.js dashboard from a single origin, and the database is created and seeded with two years of sample data on first start.",
    github: "https://github.com/amanparganiha/GhgPlatform",
    demo: "https://ghgplatform.onrender.com",
  },
  {
    id: "7",
    title: "SHL Conversational Assessment Recommender",
    description:
      "Stateless FastAPI service that helps recruiters find the right SHL assessments through a multi-turn conversation.",
    longDescription:
      "A conversational recommender that clarifies vague requests, recommends assessments from a scraped SHL catalog, and supports refinement and comparison. Uses a single LLM call per turn (Groq) with full conversation history plus TF-IDF–retrieved candidates to classify intent as CLARIFY, RECOMMEND, COMPARE, or REFUSE. Hallucinations are defended in three layers (prompt constraints, JSON-mode enforcement, and server-side schema sanitization), so recommendations only ever reference real catalog items.",
    categories: ["NLP", "Generative AI"],
    techStack: [
      "Python",
      "FastAPI",
      "Groq LLM",
      "TF-IDF",
      "RAG",
    ],
    results:
      "Stays within a 30s latency budget per turn and is evaluated with trace-based Recall@10 retrieval metrics.",
    github: "https://github.com/amanparganiha/shl-agent",
  },
  {
    id: "4",
    title: "PDF RAG Agent with GPT-4o",
    description:
      "Conversational agent that reads your PDFs and answers questions using RAG, with web search and persistent memory.",
    longDescription:
      "A conversational AI agent powered by OpenAI's GPT-4o that reads PDF documents and answers questions about them using Retrieval-Augmented Generation. Supports web search and persistent memory across sessions.",
    categories: ["Generative AI", "NLP"],
    techStack: [
      "Python",
      "OpenAI API",
      "GPT-4o",
      "RAG",
      "Vector Search",
    ],
    results:
      "Enables grounded question-answering over personal documents with cross-session memory.",
    github: "https://github.com/amanparganiha/PdfRagAgent",
    demo: "https://pdfragagent.streamlit.app/",
  },
  {
    id: "8",
    title: "AI Resume Screening System",
    description:
      "AI-powered tool that ranks resumes against a job description with match scores, strengths, gaps, and recommendations.",
    longDescription:
      "A Streamlit application that evaluates multiple candidate resumes against a job description, ranking them by compatibility. Powered by OpenAI GPT-4o-mini, it produces structured output for each candidate: a 0–100 match score, identified strengths and skill gaps, and actionable recommendations. Accepts TXT or PDF resumes, ships with a seven-resume demo dataset for instant testing, and exports ranked results to CSV.",
    categories: ["NLP", "Generative AI"],
    techStack: [
      "Python",
      "Streamlit",
      "OpenAI GPT-4o-mini",
      "Pandas",
    ],
    results:
      "Produces structured, ranked candidate evaluations with 0–100 match scores exportable as CSV.",
    github: "https://github.com/amanparganiha/ai-resume-screener",
  },
  {
    id: "9",
    title: "Incident Management System (IMS)",
    description:
      "High-throughput infrastructure monitoring and incident-response pipeline that groups failure signals into actionable incidents.",
    longDescription:
      "Built as a Zeotap SRE assignment, IMS ingests high-volume failure signals from distributed infrastructure and automatically consolidates related ones into single incidents. A rate-limited FastAPI endpoint returns 202 Accepted and pushes signals to Redis Streams for backpressure handling; an async consumer applies debounce logic (10s window) before persisting to PostgreSQL + TimescaleDB, with MongoDB for audit logs. Uses the Strategy pattern for alert evaluation and the State pattern for incident lifecycle, with a React 18 + Vite + Tailwind dashboard.",
    categories: ["Backend & Systems"],
    techStack: [
      "Python",
      "FastAPI",
      "Redis Streams",
      "PostgreSQL",
      "TimescaleDB",
      "Docker",
    ],
    results:
      "Designed for high-throughput ingestion: the rate-limited endpoint acknowledges immediately with 202 while Redis Streams decouple async processing.",
    github: "https://github.com/amanparganiha/ims-zeotap",
  },
  {
    id: "5",
    title: "Notify: AI Internship Automation Agent",
    description:
      "Multi-agent pipeline that discovers, ranks, and drafts emails for internships. Built for the Google AI Agents Intensive.",
    longDescription:
      "Notify is an AI-powered internship automation agent built for the Google AI Agents Intensive. It streamlines internship discovery, ranking, and personalized email drafting through a coordinated multi-agent pipeline.",
    categories: ["Generative AI"],
    techStack: [
      "Python",
      "LLM Agents",
      "Multi-Agent Systems",
      "Prompt Engineering",
    ],
    results:
      "Automates the end-to-end internship outreach workflow with a multi-agent system.",
    github: "https://github.com/amanparganiha/notify-capstone",
  },
  {
    id: "6",
    title: "COSMOS: AI-Pompeii (Heritage Preservation)",
    description:
      "AI-driven heritage preservation and disaster-response system, built for the Google Gemini Vibe Coding Hackathon.",
    longDescription:
      "COSMOS: AI-POMPEII is an AI-driven heritage preservation and disaster-response system built for the Google Gemini Vibe Coding Hackathon, applying generative AI to support cultural-heritage monitoring and response.",
    categories: ["Generative AI"],
    techStack: [
      "TypeScript",
      "Google Gemini",
      "React",
    ],
    results:
      "Hackathon project applying Gemini to cultural-heritage preservation and disaster response.",
    github: "https://github.com/amanparganiha/cosmos-ai-pompeii",
  },
  {
    id: "11",
    title: "Role Prep Roadmaps: Learning Tracker",
    cover: "/projects/roadmaps.webp#1280x800",
    coverAlt: "The AI/ML Engineer track in the roadmap tracker",
    description:
      "Zero-dependency web app for tracking structured learning roadmaps, with curated AI/ML career tracks and interview resources.",
    longDescription:
      "A self-contained roadmap tracker that ships as a single HTML file, with no framework, build step or backend. It organizes five curated tracks (AI/ML Engineer, Computer Vision Engineer, Forward Deployed Engineer, Remote AI Career, and my VL-JEPA thesis) into roadmaps, interview prep, Q&A banks, and resource lists. Progress is checked off per item and persisted in localStorage, with a live completion bar, light/dark themes, and adjustable text size.",
    categories: ["Tools"],
    techStack: ["HTML", "CSS", "JavaScript", "localStorage", "GitHub Pages"],
    results:
      "Single-file app with zero dependencies; per-track progress persists locally across sessions.",
    github: "https://github.com/amanparganiha/Roadmaps",
    demo: "https://amanparganiha.github.io/Roadmaps/roadmaps/index.html",
  },
];


// GitHub username, used for live activity (recent repos, contribution graph, PR feed).
export const githubUsername = "amanparganiha";

export interface Contribution {
  repo: string; // "owner/repo"
  name: string; // how the project spells its name
  url: string; // link to the merged PR (or the repo)
  title: string; // what the contribution was
  description: string; // a short note on what you did / why it mattered
  status: "merged" | "open" | "closed";
}

// Curated open-source highlights. The Open Source page also shows a live feed of
// all your pull requests pulled from the GitHub API, so this is just for the
// contributions you most want to feature.
export const contributions: Contribution[] = [
  {
    repo: "matplotlib/matplotlib",
    name: "matplotlib",
    url: "https://github.com/matplotlib/matplotlib/pull/31422",
    title: "Improve legend loc and bbox_to_anchor documentation (#26620)",
    description:
      "Clarified the legend positioning docs for loc and bbox_to_anchor, resolving issue #26620. Reviewed and approved by core maintainer timhoffm, merged, and shipped in v3.11.0.",
    status: "merged",
  },
  {
    repo: "jupyterlab/jupyterlab",
    name: "JupyterLab",
    url: "https://github.com/jupyterlab/jupyterlab/pull/18610",
    title: "Remove explicit timeouts in terminal Playwright tests",
    description:
      "Improved the reliability of JupyterLab's terminal end-to-end test suite by removing brittle explicit timeouts. Merged after multi-round maintainer review.",
    status: "merged",
  },
  {
    repo: "jupyterlab/jupyterlab",
    name: "JupyterLab",
    url: "https://github.com/jupyterlab/jupyterlab/pull/18668",
    title: "Add documentation about the Metadata Editor (Advanced Tools interface)",
    description:
      "Authored new documentation explaining the Metadata Editor in JupyterLab's Advanced Tools panel. Approved by maintainers and merged.",
    status: "merged",
  },
];
