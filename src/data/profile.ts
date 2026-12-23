import type { About, Course, Education, Experience, Hackathon, Project, News, Publication } from "@/types";
import profileImage from "../assets/images/profile.jpg";

export const about: About = {
  imageUrl: profileImage,
  name: "Muhammad Faizan",
  degree: "M.Eng Technology & Innovation Management",
  instituteName: "Hochschule Harz – University of Applied Sciences, Germany",
  email: "muhammadfaizzan@outlook.com",
  p1: "I am a Werkstudent in Digital Transformation & AI at HAKOS, where I am building centralized production software for order management, planning, shop floor data collection, and live dashboards. I am also working on AI systems for manufacturing, including a shop floor copilot and locally run LLMs.",
  p2: "Before HAKOS, I spent a year at TransPeshawar as a Graduate Trainee Engineer. I automated KPI reporting in Python, which replaced manual Excel work and cut reporting time by 70%, and I analyzed ridership data to support operational decisions.",
  p3: "I have a background in industrial engineering and am now doing my M.Eng in Technology and Innovation Management at Hochschule Harz, Germany, with coursework in machine learning, language modeling, big data, databases, information retrieval and digital business modeling. My interests are in transformer architectures and applied AI engineering, including LLM agents, RAG systems, automation workflows, data pipelines and MLOps. The work is on GitHub.",
  location: "Wernigerode, Germany",
  researchAreas: [
    "Machine Learning",
    "Deep Learning",
    "LLMs & RAG",
    "Agentic AI",
    "MLOps",
    "Data Engineering",
    "Computer Vision",
    "NLP",
  ],
  shortBio:
    "M.Eng student at Hochschule Harz working on ML engineering, data pipelines, and applied AI — seeking roles in ML, Data Science, and MLOps.",
};

export const education: Education[] = [
  {
    id: 1,
    degree: "M.Eng Technology & Innovation Management",
    university: "Hochschule Harz – University of Applied Sciences",
    location: "Wernigerode, Germany",
    period: "Sep 2024 – Present",
    gpa: "1.6",
    courses: [
      "Machine Learning",
      "Language Modeling",
      "Big Data & Geoinformation Systems",
      "Information Retrieval Technology",
      "Industry 4.0 & Smart Manufacturing",
      "Digital Business Modeling",
      "Agile Requirements Engineering",
      "Strategic Innovation Management",
      "Technology Assessment & Sustainability",
      "Smart Startup Garage",
      "Introduction to Research in Computer Science",
      "Environment Health & Safety",
    ],
  },
  {
    id: 2,
    degree: "BSc Industrial Engineering",
    university: "University of Engineering and Technology Peshawar",
    location: "Peshawar, Pakistan",
    period: "Sep 2019 – Aug 2023",
    gpa: "1.8",
    courses: [
      "Engineering Mathematics",
      "Operations Research",
      "Production & Manufacturing Systems",
      "Quality Engineering & Management",
      "Supply Chain & Logistics Management",
      "Work Study & Ergonomics",
      "Engineering Economics & Management",
      "Simulation & Modeling",
      "Project Management",
      "Statistics & Data Analysis",
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: 3,
    role: "Werkstudent – Digital Transformation & AI",
    company: "HAKOS GmbH (Precision Tool & Component Manufacturer)",
    location: "Remote",
    period: "Sep 2026 – Present",
    type: "Working Student",
    bullets: [
      "Building centralized production software that covers order management, planning, shop floor data collection, and live dashboards.",
      "Synchronizing the software with the company's ERP system to automate production feedback and eliminate manual data handling.",
      "Developing AI systems for manufacturing, including a shop floor copilot and locally run LLMs.",
    ],
  },
  {
    id: 1,
    role: "Graduate Trainee Engineer – Operations",
    company: "TransPeshawar (Urban Mobility / BRT Network)",
    location: "Peshawar, Pakistan",
    period: "Dec 2023 – Nov 2024",
    type: "Full-time",
    bullets: [
      "Tracked and reported key operational KPIs including scheduled headway compliance, trip efficiency, and travel time regularity across the BRT network.",
      "Automated the KPI reporting pipeline in Python, replacing a manual Excel workflow and cutting reporting time by 70%.",
      "Analysed passenger ridership data using time series decomposition to identify demand patterns; presented findings through interactive Tableau dashboards to support operational decision-making.",
      "Built a bulk-processing Python pipeline for fleet inspection reporting: extracted timestamps from source files, generated structured Excel reports, and cut preparation time by ~80%.",
      "Maintained daily fleet maintenance records and monitored BRT system demand to support future planning and fleet optimisation.",
    ],
  },
  {
    id: 2,
    role: "Engineering Intern",
    company: "Atlas Honda (Motorcycle Manufacturer)",
    location: "Lahore, Pakistan",
    period: "Sep 2022 – Oct 2022",
    type: "Internship",
    bullets: [
      "Conducted a risk assessment using a risk factor matrix, scoring and ranking identified hazards including ergonomic and chemical inhalation risks; presented findings to senior management.",
      "Performed a micro motion study of assembly line workers to identify inefficiencies in repetitive tasks and recommended changes to reduce unnecessary movement and worker fatigue.",
    ],
  },
];

export const courses: Course[] = [
  {
    id: 1,
    title: "Self-Improving AI Agents",
    code: "CS329A",
    provider: "Stanford University",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Language Modeling from Scratch",
    code: "CS336",
    provider: "Stanford University",
    status: "Completed",
  },
  {
    id: 3,
    title: "Deep Learning",
    code: "CS230",
    provider: "Stanford University",
    status: "Completed",
  },
  {
    id: 4,
    title: "Machine Learning",
    code: "CS229",
    provider: "Stanford University",
    status: "Completed",
  },
  {
    id: 5,
    title: "Artificial Intelligence: Principles and Techniques",
    code: "CS221",
    provider: "Stanford University",
    status: "Completed",
  },
  {
    id: 6,
    title: "Introduction to Computer Science",
    code: "CS50",
    provider: "Harvard University",
    status: "Completed",
  },
];

export const hackathons: Hackathon[] = [
  {
    id: 1,
    title: "Top Contributor",
    organization: "Major League Hacking (MLH)",
    period: "2026",
    bullets: [
      "Solved all challenges across the GenAI, Data, and Agents hackathon weeks.",
    ],
  },
  {
    id: 2,
    title: "CS50 Puzzle Day",
    organization: "Harvard University",
    period: "2024 & 2025",
    bullets: [
      "Solved all puzzles in both the 2024 and 2025 editions.",
    ],
  },
];

export const publications: Publication[] = [
  {
    id: 1,
    title:
      "A Hybrid Algorithm for Time-Dependent Capacitated Vehicle Routing Problem Optimisation",
    authors: ["Muhammad Faizan", "et al."],
    pdfLink: "",
    talkLink: "",
    year: "2024",
    doi: "Journal of Innovations in Business and Industry",
  },
];

export const news: News[] = [
  {
    id: 1,
    title:
      "Built Veto Agent at MLH Global Hack Week — AI agent with human-in-the-loop authorization using Groq + Google Calendar API",
    year: "2026",
    category: "January",
  },
  {
    id: 2,
    title:
      "Built Privacy-Aware RAG Bot at MLH Global Hack Week — fine-grained document access control using Auth0 FGA and FAISS",
    year: "2026",
    category: "January",
  },
  {
    id: 3,
    title:
      "FactVerify AI earned Grade 1 (top score) at Smart Startup Garage for investor pitch and live product demo",
    year: "2025",
    category: "December",
  },
  {
    id: 4,
    title:
      "Surveillance Activity Detection pipeline achieved 93% accuracy across 14 activity classes on UCF-Crime dataset",
    year: "2025",
    category: "November",
  },
  {
    id: 5,
    title:
      "Collected primary research data at Hannover Messe 2025 for AutoMind Robotics market entry strategy project",
    year: "2025",
    category: "April",
  },
  {
    id: 6,
    title:
      "Started M.Eng in Technology and Innovation Management at Hochschule Harz, Germany",
    year: "2024",
    category: "September",
  },
  {
    id: 7,
    title:
      "Published: A Hybrid Algorithm for Time-Dependent Capacitated VRP Optimisation — Journal of Innovations in Business and Industry",
    year: "2024",
    category: "March",
  },
  {
    id: 8,
    title:
      "Awarded CMEEF Merit-Based Academic Scholarship (Full) for outstanding academic performance",
    year: "2023",
    category: "August",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "CampusGuideGPT",
    tech: ["Python", "FastAPI", "React", "Pinecone", "Groq LLM", "Llama 3.3 70B", "fastembed", "Railway", "Vercel"],
    description:
      "Full-stack RAG chatbot for Hochschule Harz students — ask anything about admissions, programs, or campus life in plain language. Pipeline: question → fastembed (all-MiniLM-L6-v2) → Pinecone vector search (top-3 context retrieval) → prompt builder → Llama 3.3 70B via Groq → conversational response with source references. Includes prompt injection sanitizer and a global daily rate limiter. FastAPI backend deployed on Railway, React/Vite frontend on Vercel with auto-deploy on every push. Live at campus-guide-gpt.vercel.app.",
    year: "",
    githubLink: "https://github.com/ghfaizan/CampusGuideGPT",
  },
  {
    id: 2,
    title: "Veto Agent",
    tech: ["Python", "Flask", "Groq LLM", "Google Calendar API", "OAuth 2.0"],
    description:
      "AI agent with async human-in-the-loop authorization built at MLH Global Hack Week. Safe read actions execute immediately; high-impact actions (create/delete events) pause and send an approval email with Approve/Deny links before executing. Intent classification via Groq routes commands to the Calendar API.",
    year: "",
    githubLink: "https://github.com/ghfaizan/veto-agent",
  },
  {
    id: 3,
    title: "Privacy-Aware RAG Bot",
    tech: ["Python", "Flask", "Auth0 FGA", "Groq LLM", "FAISS", "HuggingFace Embeddings"],
    description:
      "Standard RAG retrieves by what you ask — this one retrieves by who you are. Built at MLH Global Hack Week using Auth0 FGA, FAISS, and Groq (Llama 3.3 70B). FGA checks document-level permissions before retrieval, so unauthorized documents never enter the pipeline. Same question, different user, different result.",
    year: "",
    githubLink: "https://github.com/ghfaizan/privacy-aware-rag-bot",
  },
  {
    id: 4,
    title: "Surveillance Activity Detection",
    tech: ["Python", "PyTorch", "YOLOv8-pose", "LSTM", "Autoencoder", "OpenCV", "Streamlit"],
    description:
      "Real-time suspicious activity detection on UCF-Crime surveillance footage. YOLOv8-pose reduces input from ~6M pixels to 34 keypoints per frame; 30-frame sequences fed into an LSTM classifier achieved 93% accuracy and 93% weighted F1 across 14 activity classes on 218k sequences. An autoencoder trained exclusively on normal behavior flags unknown anomalies via reconstruction error.",
    year: "",
    githubLink: "https://github.com/ghfaizan/surveillance-pipeline",
  },
  {
    id: 5,
    title: "Credit Card Fraud Detection",
    tech: ["Python", "scikit-learn", "FastAPI", "SMOTE", "Docker"],
    description:
      "Fraud detection pipeline on 284,807 credit card transactions (0.17% fraud rate). Applied SMOTE on training data to fix class imbalance — 394 → 227k fraud cases. Trained Decision Tree (recall 0.83, AUC 0.88) and SVM (AUC 0.94); chose Decision Tree for higher recall. Predictions served via FastAPI with separate endpoints per model.",
    year: "",
    githubLink: "https://github.com/ghfaizan/insurance-fraud-detection",
  },
  {
    id: 6,
    title: "Model Drift Pipeline",
    tech: ["Python", "FastAPI", "scikit-learn", "SciPy", "GitHub Actions", "Docker"],
    description:
      "End-to-end MLOps pipeline that detects feature distribution drift using KS tests across 11 features with configurable thresholds. On drift, the pipeline automatically retrains a RandomForest model and opens a GitHub PR with a champion vs new model metrics comparison. CI/CD via GitHub Actions; Docker image published to GitHub Container Registry.",
    year: "",
    githubLink: "https://github.com/ghfaizan/model_drift_pipeline",
  },
  {
    id: 7,
    title: "FactVerify AI",
    tech: ["Python", "Streamlit", "Fact-Checking APIs", "B2B/B2C Monetisation"],
    description:
      "AI fact-checker that verifies claims against academic and government sources (.gov, .edu, DOI) and returns cited answers — built as Technical Lead during Smart Startup Garage. Powered by Groq (LLaMA 3.1 8B) with Firebase Auth and Streamlit. Pitched live with a working demo, earned Grade 1.",
    year: "",
    githubLink: "https://github.com/ghfaizan/Factverify_Ai",
  },
  {
    id: 8,
    title: "KaufDa Deal Finder",
    tech: ["Python", "Flask", "React", "MySQL", "GitHub Actions", "Vercel", "Render"],
    description:
      "Built out of frustration with checking every supermarket app separately. Scrapes KaufDa's internal API for live deals from Lidl, Rewe, Netto, and Kaufland — search a product across all stores at once, and the cheapest result gets flagged automatically. Filter by category, sort by discount or price, and refresh on demand. Pipeline: Python scraper → MySQL → Flask REST API → React frontend, with GitHub Actions handling weekly auto-scraping.",
    year: "",
    githubLink: "https://github.com/ghfaizan/kaufda_deal_finder",
  },
  {
    id: 9,
    title: "GPT-2 from Scratch",
    tech: ["Python", "PyTorch", "Transformers", "Tokenization", "Language Modeling"],
    description:
      "Full GPT-2 architecture implemented from scratch in PyTorch — multi-head self-attention, positional embeddings, transformer blocks, layer norm, and autoregressive language modeling. Covers the complete pretraining pipeline from tokenization to next-token prediction, built to deeply understand how large language models work at the implementation level.",
    year: "",
    githubLink: "https://github.com/ghfaizan/gpt2_from_scratch",
  },
  {
    id: 10,
    title: "MoE-BERT",
    tech: ["PyTorch", "BERT", "Mixture of Experts", "GLUE Benchmark", "Hugging Face"],
    description:
      "Mixture of Experts architecture integrated with BERT, trained from scratch and benchmarked on GLUE. MoE routing selects a subset of expert feed-forward layers per token, improving parameter efficiency over dense transformers at equivalent compute.",
    year: "",
    githubLink: "https://github.com/ghfaizan/MoE_BERT",
  },
];
