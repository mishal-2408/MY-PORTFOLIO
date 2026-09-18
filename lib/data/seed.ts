import {
  Profile,
  Project,
  Skill,
  Achievement,
  Experience,
  ResumeRecord,
  SiteSettings,
} from "@/types/portfolio";

export const initialProfile: Profile = {
  id: "profile-1",
  name: "Mishal S",
  headline: "Aspiring Software Engineer",
  professional_title: "Pursuing B.Tech AI & ML (Pre-Final Year)",
  executive_summary:
    "Pre-final year engineering student specializing in Artificial Intelligence & Machine Learning with a deep passion for building resilient software systems, performant backend architectures, and intelligent web applications. Experienced in developing full-stack platforms, integrating machine learning pipelines, and participating in competitive hackathons.",
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Artificial Intelligence & Machine Learning",
  university: "APJ Abdul Kalam Technological University",
  current_year: "Pre-Final Year",
  graduation_year: "2026",
  location: "Kerala, India",
  availability: "Ready to avail the internship opportunity",
  short_tagline: "Curious by nature, I love exploring ideas and turning them into working solutions.",
  email: "mishalair2408@gmail.com",
  github_url: "https://github.com/mishal-2408",
  linkedin_url: "https://www.linkedin.com/in/mishal-s-355a6a317",
  portfolio_url: "https://github.com/mishal-2408",
  active_resume_url: "https://raw.githubusercontent.com/mishal-2408/portfolio/main/public/resume.pdf",
  active_resume_name: "Mishal_S_Software_Engineering_Resume.pdf",
  avatar_url: "/avatar.png",
};

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    title: "AuraVector — Distributed Hybrid Neural Search Engine",
    slug: "auravector-neural-search",
    short_description:
      "A high-throughput hybrid semantic search system combining dense vector embeddings with sparse BM25 indexing for low-latency retrieval.",
    problem_statement:
      "Traditional lexical search misses deep contextual nuance, whereas pure dense vector retrieval is computationally heavy and often fails on exact keyword, acronym, or code syntax queries.",
    solution:
      "Architected a two-stage hybrid retrieval pipeline using reciprocal rank fusion (RRF) with HNSW vector indices and custom tokenizer caches, slashing query latency by 42% while elevating top-5 recall.",
    features: [
      "Sub-15ms vector similarity queries using quantized embeddings",
      "Dynamic Reciprocal Rank Fusion (RRF) combining dense & BM25 lexical signals",
      "Asynchronous embedding ingestion queue backed by Redis and Celery",
      "Interactive query playground with cosine distance visualizations",
    ],
    role: "Lead Systems Architect & Backend Developer",
    team_type: "Solo",
    tech_stack: ["Python", "FastAPI", "Qdrant", "PyTorch", "Redis", "Docker", "Next.js"],
    status: "Deployed",
    github_url: "https://github.com/mishal-dev/auravector-engine",
    live_url: "https://auravector.demo.dev",
    category: "AI/ML",
    start_date: "2025-01-10",
    completion_date: "2025-03-01",
    featured: true,
    display_order: 1,
    architecture_notes:
      "Microservice architecture with FastAPI query gateway -> HNSW indexer in memory -> Async Celery worker for batched PyTorch vectorization.",
  },
  {
    id: "proj-2",
    title: "CodeSentry — Automated Static Analysis & AST Security Auditor",
    slug: "codesentry-ast-auditor",
    short_description:
      "Static code analysis tool utilizing Abstract Syntax Tree (AST) parsing and LLM-assisted verification to detect injection vulnerabilities in Git PRs.",
    problem_statement:
      "Security scanning in CI/CD pipelines either produces noisy false positives or runs too slowly, hindering agile student and open-source teams.",
    solution:
      "Built a hybrid scanner that first performs deterministic AST pattern matching for known CVE patterns, then leverages fine-tuned small language models to inspect contextual control flows.",
    features: [
      "Fast AST traversal for Python, TypeScript, and Go syntax trees",
      "GitHub Action integration that posts granular inline review comments",
      "Deterministic data-flow taint analysis for SQL and command injections",
      "Exportable SARIF report compliant with standard DevSecOps dashboards",
    ],
    role: "Full-Stack Engineer & Core Maintainer",
    team_type: "Team",
    team_members: ["Mishal S (Lead)", "K. Arjun (Frontend)"],
    tech_stack: ["TypeScript", "Node.js", "Tree-sitter", "Python", "GitHub Actions", "Tailwind CSS"],
    status: "Deployed",
    github_url: "https://github.com/mishal-dev/codesentry-auditor",
    live_url: "https://codesentry.demo.dev",
    category: "Systems & Cloud",
    start_date: "2024-09-15",
    completion_date: "2024-11-20",
    featured: true,
    display_order: 2,
    architecture_notes:
      "Tree-sitter grammars parse source trees into ASTs. Taint analyzer tracks sink-source flows. Next.js dashboard visualizes pipeline health.",
  },
  {
    id: "proj-3",
    title: "NeuroPulse — Real-Time Medical Signal Anomaly Detection",
    slug: "neuropulse-anomaly-detection",
    short_description:
      "Lightweight edge-compatible 1D Convolutional Bi-LSTM model for real-time ECG arrhythmia classification with explainable Grad-CAM heatmaps.",
    problem_statement:
      "Telemetry devices require instantaneous cardiac anomaly detection without sending unencrypted health telemetry across unreliable public networks.",
    solution:
      "Engineered an ONNX-quantized 1D-CNN + BiLSTM network achieving 97.4% F1-score on the MIT-BIH dataset while fitting under 4MB of RAM for edge inference.",
    features: [
      "Real-time WebSocket streaming of physiological waveform data",
      "Sub-5ms inference on consumer hardware with ONNX Runtime",
      "Temporal Grad-CAM visualizations identifying anomalous pulse intervals",
      "Responsive React medical telemetry dashboard with Canvas rendering",
    ],
    role: "Machine Learning Researcher & Platform Engineer",
    team_type: "Solo",
    tech_stack: ["Python", "TensorFlow", "ONNX", "WebSockets", "React", "Chart.js"],
    status: "Completed",
    github_url: "https://github.com/mishal-dev/neuropulse-ecg",
    category: "AI/ML",
    start_date: "2024-05-01",
    completion_date: "2024-08-12",
    featured: true,
    display_order: 3,
    architecture_notes:
      "Data stream -> Wavelet transform preprocessing -> 1D Conv Bi-LSTM in ONNX -> WebSocket broadcast -> 60fps HTML5 Canvas display.",
  },
  {
    id: "proj-4",
    title: "OrbitMesh — Distributed Event Bus with Raft Consensus",
    slug: "orbitmesh-event-bus",
    short_description:
      "An educational distributed commit log and messaging system implementing Raft consensus for fault-tolerant state machine replication.",
    problem_statement:
      "Understanding internal trade-offs of modern message brokers (Kafka/Pulsar) requires hands-on implementation of partition tolerance and leader election.",
    solution:
      "Built a zero-external-dependency Raft distributed log with heartbeats, leader election timeouts, snapshotting, and gRPC client bindings.",
    features: [
      "Leader election, log replication, and cluster membership reconfiguration",
      "Persistent append-only write-ahead log (WAL) on disk",
      "gRPC interface for cross-node communication and client publish/subscribe",
      "Chaos testing suite simulating network partitions and packet drops",
    ],
    role: "Backend & Systems Developer",
    team_type: "Solo",
    tech_stack: ["Go", "gRPC", "Protobuf", "Docker", "Linux"],
    status: "In Development",
    github_url: "https://github.com/mishal-dev/orbitmesh-raft",
    category: "Systems & Cloud",
    start_date: "2025-02-01",
    featured: false,
    display_order: 4,
  },
];

export const initialSkills: Skill[] = [
  // Languages
  { id: "sk-1", name: "Python", category: "Languages", proficiency_level: "Advanced", display_order: 1, featured: true },
  { id: "sk-2", name: "TypeScript", category: "Languages", proficiency_level: "Proficient", display_order: 2, featured: true },
  { id: "sk-3", name: "JavaScript (ES6+)", category: "Languages", proficiency_level: "Advanced", display_order: 3, featured: true },
  { id: "sk-4", name: "Java", category: "Languages", proficiency_level: "Proficient", display_order: 4, featured: false },
  { id: "sk-5", name: "SQL (PostgreSQL)", category: "Languages", proficiency_level: "Proficient", display_order: 5, featured: true },
  { id: "sk-6", name: "C / C++", category: "Languages", proficiency_level: "Foundational", display_order: 6, featured: false },

  // Web & Backend
  { id: "sk-7", name: "Next.js (App Router)", category: "Web & Backend", proficiency_level: "Advanced", display_order: 1, featured: true },
  { id: "sk-8", name: "React 19", category: "Web & Backend", proficiency_level: "Advanced", display_order: 2, featured: true },
  { id: "sk-9", name: "Node.js & Express", category: "Web & Backend", proficiency_level: "Proficient", display_order: 3, featured: true },
  { id: "sk-10", name: "FastAPI", category: "Web & Backend", proficiency_level: "Proficient", display_order: 4, featured: true },
  { id: "sk-11", name: "Tailwind CSS", category: "Web & Backend", proficiency_level: "Advanced", display_order: 5, featured: true },
  { id: "sk-12", name: "RESTful & WebSocket APIs", category: "Web & Backend", proficiency_level: "Proficient", display_order: 6, featured: false },

  // AI/ML & Data Engineering
  { id: "sk-13", name: "PyTorch", category: "AI/ML & Data Engineering", proficiency_level: "Proficient", display_order: 1, featured: true },
  { id: "sk-14", name: "TensorFlow / Keras", category: "AI/ML & Data Engineering", proficiency_level: "Proficient", display_order: 2, featured: true },
  { id: "sk-15", name: "Scikit-Learn", category: "AI/ML & Data Engineering", proficiency_level: "Advanced", display_order: 3, featured: false },
  { id: "sk-16", name: "Vector Databases (Qdrant, Pinecone)", category: "AI/ML & Data Engineering", proficiency_level: "Proficient", display_order: 4, featured: true },
  { id: "sk-17", name: "Hugging Face & LLM Orchestration", category: "AI/ML & Data Engineering", proficiency_level: "Proficient", display_order: 5, featured: true },
  { id: "sk-18", name: "Pandas & NumPy", category: "AI/ML & Data Engineering", proficiency_level: "Advanced", display_order: 6, featured: false },

  // Databases & Cloud
  { id: "sk-19", name: "Supabase", category: "Databases & Cloud", proficiency_level: "Advanced", display_order: 1, featured: true },
  { id: "sk-20", name: "PostgreSQL", category: "Databases & Cloud", proficiency_level: "Proficient", display_order: 2, featured: true },
  { id: "sk-21", name: "MongoDB", category: "Databases & Cloud", proficiency_level: "Proficient", display_order: 3, featured: false },
  { id: "sk-22", name: "Redis Caching", category: "Databases & Cloud", proficiency_level: "Proficient", display_order: 4, featured: true },
  { id: "sk-23", name: "Docker & Containerization", category: "Databases & Cloud", proficiency_level: "Proficient", display_order: 5, featured: true },
  { id: "sk-24", name: "Vercel / Cloudflare", category: "Databases & Cloud", proficiency_level: "Proficient", display_order: 6, featured: false },

  // Tools & DevOps
  { id: "sk-25", name: "Git & GitHub", category: "Tools & DevOps", proficiency_level: "Advanced", display_order: 1, featured: true },
  { id: "sk-26", name: "GitHub Actions CI/CD", category: "Tools & DevOps", proficiency_level: "Proficient", display_order: 2, featured: true },
  { id: "sk-27", name: "Linux / Bash Scripting", category: "Tools & DevOps", proficiency_level: "Proficient", display_order: 3, featured: false },
  { id: "sk-28", name: "Postman API Testing", category: "Tools & DevOps", proficiency_level: "Proficient", display_order: 4, featured: false },

  // Professional Competencies
  { id: "sk-29", name: "System Design & Architecture", category: "Professional Competencies", proficiency_level: "Proficient", display_order: 1, featured: true },
  { id: "sk-30", name: "Algorithmic Problem Solving", category: "Professional Competencies", proficiency_level: "Advanced", display_order: 2, featured: true },
  { id: "sk-31", name: "Technical Documentation", category: "Professional Competencies", proficiency_level: "Advanced", display_order: 3, featured: false },
  { id: "sk-32", name: "Team Collaboration & Agile", category: "Professional Competencies", proficiency_level: "Proficient", display_order: 4, featured: false },
];

export const initialAchievements: Achievement[] = [
  {
    id: "ach-1",
    title: "1st Place Winner — State-Level Hackathon 2024",
    event_name: "InnovateX AI Hackathon",
    organizer: "IEEE Student Branch & Tech Council",
    location: "Kochi, India",
    event_date: "November 2024",
    status: "Winner",
    description:
      "Led a 4-person team to conceptualize, engineer, and deploy an automated real-time disaster relief routing algorithm with offline mesh sync within 36 straight hours.",
    proof_url: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?auto=format&fit=crop&w=1200&q=80",
    proof_type: "image",
    external_link: "https://innovatex-hackathon.org/results/2024",
    featured: true,
    display_order: 1,
  },
  {
    id: "ach-2",
    title: "Finalist — National Smart India Hackathon (SIH)",
    event_name: "Smart India Hackathon 2024",
    organizer: "Ministry of Education & AICTE",
    location: "National Round, India",
    event_date: "September 2024",
    status: "Finalist",
    description:
      "Qualified among the top 1% nationwide teams for developing an automated drone surveillance classification model for perimeter anomaly detection.",
    proof_url: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    proof_type: "image",
    featured: true,
    display_order: 2,
  },
  {
    id: "ach-3",
    title: "Runner-Up — Open Innovation Coding Challenge",
    event_name: "CodeQuest 2024",
    organizer: "ACM Student Chapter",
    location: "Kerala, India",
    event_date: "March 2024",
    status: "Runner-up",
    description:
      "Constructed a high-concurrency event registration microservice using Redis and Node.js capable of sustaining 2,500 simultaneous requests per second.",
    proof_url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    proof_type: "image",
    featured: false,
    display_order: 3,
  },
];

export const initialExperiences: Experience[] = [
  {
    id: "exp-1",
    company: "Nexus AI Labs",
    role: "Software Engineering Intern (AI & Backend)",
    type: "Internship",
    start_date: "June 2024",
    end_date: "August 2024",
    currently_working: false,
    location: "Remote / Hybrid",
    description:
      "Contributed to core data pipelines and backend microservices supporting multi-tenant document ingestion and retrieval.",
    responsibilities: [
      "Implemented asynchronous document parsing workers using Celery and Redis, reducing average document processing lag by 35%.",
      "Designed and documented REST endpoints for vector search queries with strict schema validation using Pydantic.",
      "Wrote integration test suites achieving 88% branch coverage across ingestion services.",
    ],
    technologies: ["Python", "FastAPI", "Redis", "Docker", "PostgreSQL", "Git"],
    company_website: "https://nexusailabs.io",
    display_order: 1,
  },
];

export const initialResumes: ResumeRecord[] = [
  {
    id: "res-1",
    title: "Mishal S — Software Engineering Resume (2025)",
    file_url: "/resume.pdf",
    file_name: "Mishal_S_Software_Engineering_Resume.pdf",
    upload_date: "2025-01-15",
    file_size: "184 KB",
    is_active: true,
  },
];

export const initialSiteSettings: SiteSettings = {
  id: "settings-1",
  show_fulltime_section: true,
  show_github_contributions: true,
  maintenance_mode: false,
  enable_contact_form: true,
  announcement_banner: "",
};
