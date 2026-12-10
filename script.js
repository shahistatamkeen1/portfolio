"use strict";

/* =========================================================
   Field Console: Shahista Tamkeen
   Plain JS, no build step.
   ========================================================= */

const RESUME_PDF = "Shahista_Tamkeen_Resume.pdf";
const EMAIL = "shahistatamkeen786@gmail.com";
const PROFILE_LINKS = {
  github: "https://github.com/shahistatamkeen1",
  linkedin: "https://www.linkedin.com/in/shahista-t03/"
};

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotion = () => motionQuery.matches;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const pad2 = (n) => String(n).padStart(2, "0");
const clamp01 = (n) => Math.min(1, Math.max(0, n));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ---------- Project case studies (unchanged content) ---------- */
const projectCaseStudies = {
  alpharesearch: {
    problem: "A SEBI-registered Research Analyst needed a compliant platform for onboarding clients, collecting fees and publishing research, running on low-cost shared hosting with no Docker, Redis or Node on the server.",
    contribution: "Deployed and operated the Laravel 12 app on Hostinger (PHP 8.3, MySQL, SSH, a public-only web root so .env and KYC uploads stay private, single cron entry, HTTPS), set up the GitHub Actions test-then-deploy pipeline, debugged and tested the client and admin flows, and contributed frontend and backend fixes.",
    outcome: "A live production site the analyst uses to onboard clients, publish research and handle complaints.",
    pipeline: ["Code", "Test in CI", "Deploy to Hostinger", "Debug + UAT", "Live"],
    accent: "#FF7A59",
    accentRgb: "255, 122, 89"
  },
  "digital-twin": {
    problem: "Career, finance, and health decisions are usually handled by disconnected tools with no shared memory or coordinated reasoning.",
    contribution: "Designed a multi-agent architecture with LangGraph orchestration, persistent memory, RAG, FastAPI services, and approval-aware workflows.",
    outcome: "An evolving production platform that coordinates specialized AI twins while preserving context across user goals and decisions.",
    pipeline: ["User context", "Vector memory", "Twin agents", "LangGraph", "Product UI"],
    accent: "#a98cff",
    accentRgb: "169, 140, 255"
  },
  "cloud-monitor": {
    problem: "Infrastructure teams need faster visibility into anomalies and clearer remediation guidance than raw monitoring dashboards provide.",
    contribution: "Built the monitoring interface and integrated real-time metrics, intelligent alerts, secure APIs, Azure infrastructure, and OpenAI-generated recommendations.",
    outcome: "A deployed cloud operations platform that turns system signals into actionable security and reliability insights.",
    pipeline: ["Cloud metrics", "Anomaly engine", "AI analysis", "Secure API", "Live dashboard"],
    accent: "#63b7ff",
    accentRgb: "99, 183, 255"
  },
  "point-cloud": {
    problem: "Construction point-cloud inspection is difficult to validate manually and often lacks accessible deviation and measurement tooling.",
    contribution: "Connected Open3D processing with FastAPI and an interactive Three.js viewer for registration, heatmaps, measurements, comparison, and export.",
    outcome: "A working 3D quality-assessment application with live inspection, alignment metrics, AI classification, and reporting tools.",
    pipeline: ["PLY upload", "Open3D", "QA analysis", "FastAPI", "3D viewer"],
    accent: "#f2a65a",
    accentRgb: "242, 166, 90"
  },
  "job-tracker": {
    problem: "Candidates lose time maintaining scattered application records and manually interpreting recruitment emails and status changes.",
    contribution: "Created an application workspace with email synchronization, AI parsing, deduplication, stage tracking, analytics, and career-support workflows.",
    outcome: "A centralized productivity system that makes application progress, follow-ups, and career insights easier to manage.",
    pipeline: ["Email sync", "AI parser", "Application data", "ATS workflow", "Career insights"],
    accent: "#53d6b5",
    accentRgb: "83, 214, 181"
  },
  rfi: {
    problem: "Construction RFIs frequently depend on manual communication, creating approval delays and limited status visibility.",
    contribution: "Developed the Power Apps experience, Dataverse model, Power Automate approval routing, comments, filters, and complete history tracking.",
    outcome: "A completed traceable workflow that centralizes submissions, approvals, ownership, and real-time RFI status.",
    pipeline: ["RFI submission", "Dataverse", "Approval flow", "Notifications", "History dashboard"],
    accent: "#f5c76c",
    accentRgb: "245, 199, 108"
  },
  readmission: {
    problem: "Healthcare teams need an understandable way to explore readmission patterns and identify high-risk patients from model results.",
    contribution: "Prepared the data, trained and evaluated predictive models, and created an interactive dashboard for performance and risk exploration.",
    outcome: "A deployed decision-support experience connecting model performance with patient-level readmission insights.",
    pipeline: ["Patient data", "Feature pipeline", "Risk model", "Evaluation", "Dashboard"],
    accent: "#ff8da9",
    accentRgb: "255, 141, 169"
  },
  portfolio: {
    problem: "A broad AI engineering profile can feel fragmented when projects, research, cloud work, and product skills are presented separately.",
    contribution: "Designed and developed a responsive portfolio system with accessible interactions, structured case studies, and recruiter-focused content hierarchy.",
    outcome: "A cohesive professional narrative that makes technical depth, production experience, and project evidence easier to evaluate.",
    pipeline: ["Content strategy", "UI system", "Responsive build", "Accessibility", "GitHub Pages"],
    accent: "#53d6b5",
    accentRgb: "83, 214, 181"
  },
  ecommerce: {
    problem: "A handcrafted clothing brand needed a digital storefront capable of supporting collections, customization, authentication, and order handling.",
    contribution: "Developed the responsive shopping experience, backend services, data model, REST integrations, authentication, and order workflow.",
    outcome: "A full-stack commerce foundation designed around made-to-order products and a brand-specific customer journey.",
    pipeline: ["Product catalog", "Customization", "REST API", "PostgreSQL", "Order flow"],
    accent: "#ff8da9",
    accentRgb: "255, 141, 169"
  },
  "banking-risk": {
    problem: "Lending teams need interpretable credit-risk and loan insights rather than isolated prediction outputs.",
    contribution: "Built preprocessing, supervised learning, segmentation, evaluation, and interactive analytics workflows using financial customer data.",
    outcome: "A deployed risk-analysis dashboard supporting loan prediction, customer segmentation, and explainable lending insights.",
    pipeline: ["Financial data", "Feature engineering", "Risk models", "Explainability", "Analytics UI"],
    accent: "#f5c76c",
    accentRgb: "245, 199, 108"
  },
  "brain-age": {
    problem: "Biological brain-age estimation from MRI requires a reproducible image-processing and deep-learning research workflow.",
    contribution: "Implemented preprocessing, augmentation, CNN feature learning, training, evaluation, and research documentation.",
    outcome: "A published research contribution with reproducible experiments, presentation material, and an accessible technical report.",
    pipeline: ["MRI images", "Preprocessing", "CNN model", "Evaluation", "Research paper"],
    accent: "#a98cff",
    accentRgb: "169, 140, 255"
  },
  nlp: {
    problem: "Text classification requires a reliable pipeline that compares representations, models, and tuning strategies rather than relying on one experiment.",
    contribution: "Created vectorization, model comparison, cross-validation, hyperparameter tuning, and evaluation workflows for sentiment classification.",
    outcome: "A documented NLP system demonstrating the complete path from raw text to validated classification results.",
    pipeline: ["Raw text", "Vectorization", "Model tuning", "Validation", "Classification"],
    accent: "#63b7ff",
    accentRgb: "99, 183, 255"
  },
  pneumonia: {
    problem: "Chest X-ray classification requires careful preprocessing and transparent evaluation to avoid misleading medical-imaging results.",
    contribution: "Built an image pipeline with augmentation, CNN modeling, confusion-matrix analysis, ROC evaluation, and documented experiments.",
    outcome: "A complete medical computer-vision study with reproducible training, evaluation evidence, and presentation assets.",
    pipeline: ["X-ray images", "Augmentation", "CNN training", "ROC analysis", "Classification"],
    accent: "#ff8da9",
    accentRgb: "255, 141, 169"
  }
};

/* Titles, screenshots and every existing link for each project. */
const projectMeta = {
  alpharesearch: {
    title: "Dinesh Alpha Research",
    label: "Client deployment · Live",
    coral: true,
    image: "images/alpharesearch.webp",
    alt: "Dinesh Alpha Research website",
    links: [
      { type: "live", label: "Live site", href: "https://dineshalpharesearch.in" },
      { type: "github", href: "https://github.com/laxmivikasbogoju/alpharesearch" }
    ]
  },
  "digital-twin": {
    title: "Digital Twin Platform",
    label: "Multi-agent AI",
    image: "images/digital-twin.png",
    alt: "Digital Twin multi-agent AI platform interface",
    links: [{ type: "github", href: "https://github.com/shahistatamkeen1/my_digital_twin" }]
  },
  "point-cloud": {
    title: "3D Point Cloud QA",
    label: "Computer vision",
    image: "images/pointcloud.png",
    alt: "3D point cloud QA system with a deviation heatmap",
    links: [
      { type: "live", label: "Live demo", href: "https://3-d-point-cloud-qa-system.vercel.app/" },
      { type: "github", href: "https://github.com/shahistatamkeen1/3D_Point_Cloud_QA_System" }
    ]
  },
  "cloud-monitor": {
    title: "AI Cloud Monitoring & Security",
    label: "Azure · OpenAI",
    image: "images/AICLoud.png",
    alt: "AI-powered cloud monitoring and security platform",
    links: [{ type: "github", href: "https://github.com/shahistatamkeen1/AI_powered_cloud_monitoring_and_security_platform" }]
  },
  "banking-risk": {
    title: "Customer Risk & Loan Prediction",
    label: "Financial ML",
    image: "images/Banking.png",
    alt: "Banking customer risk and loan analysis dashboard",
    links: [
      { type: "github", href: "https://github.com/shahistatamkeen1/Banking-Customer-Risk-Loan-Analysis" },
      { type: "live", href: "https://loan-risk-dashboard.streamlit.app" }
    ]
  },
  readmission: {
    title: "Patient Readmission Dashboard",
    label: "Healthcare ML",
    image: "images/patient.png",
    alt: "Patient readmission dashboard",
    links: [
      { type: "github", href: "https://github.com/shahistatamkeen1/patient-readmission-dashboard" },
      { type: "live", href: "https://patient-readmission-dashboard.streamlit.app/" }
    ]
  },
  "brain-age": {
    title: "Brain Age Prediction",
    label: "Published research",
    image: "images/brain-age.jpg",
    alt: "Brain age prediction using deep learning",
    links: [
      { type: "pdf", label: "Report", file: "projects/brain-age-report.pdf" },
      { type: "pdf", label: "Presentation", file: "projects/brain-age-presentation.pdf" },
      { type: "pdf", label: "Research Paper", file: "projects/Published research paper.pdf" },
      { type: "github", href: "https://github.com/shahistatamkeen1/AI_for_Brain_Age" }
    ]
  },
  "job-tracker": {
    title: "Job Tracker",
    label: "AI Product",
    image: "images/careepulse.png",
    alt: "Job Tracker application",
    links: [{ type: "github", href: "https://github.com/shahistatamkeen1/Job_Tracker" }]
  },
  rfi: {
    title: "Construction RFI App",
    label: "Power Platform",
    image: "images/RFI.png",
    alt: "Construction RFI management app",
    links: [{ type: "video", label: "Demo Video", file: "videos/rfi-demo.mp4" }]
  },
  nlp: {
    title: "Natural Language Processing System",
    label: "NLP",
    image: "images/nlp.jpg",
    alt: "Natural language processing system",
    links: [
      { type: "pdf", label: "Report", file: "projects/nlp-report.pdf" },
      { type: "pdf", label: "Presentation", file: "projects/nlp-presentation.pdf" }
    ]
  },
  pneumonia: {
    title: "Pneumonia Detection Using CNN",
    label: "Medical vision",
    image: "images/pneumonia.jpg",
    alt: "Pneumonia detection using a CNN",
    links: [
      { type: "pdf", label: "Report", file: "projects/pneumonia-report.pdf" },
      { type: "pdf", label: "Presentation", file: "projects/pneumonia-presentation.pdf" }
    ]
  },
  ecommerce: {
    title: "E-Commerce: MOH BY AMIKSHA",
    label: "Full stack",
    image: "images/E-commerce.png",
    alt: "MOH BY AMIKSHA e-commerce website",
    links: [{ type: "github", href: "https://github.com/shahistatamkeen1/MOH-by-Amiksha" }]
  },
  portfolio: {
    title: "Personal Portfolio Website",
    label: "Product design",
    image: "images/portfolio.png",
    alt: "Personal portfolio website",
    links: [
      { type: "github", href: "https://github.com/shahistatamkeen1/portfolio" },
      { type: "live", href: "https://shahistatamkeen1.github.io/portfolio/" }
    ]
  }
};

/* ---------- Stack categories ---------- */
const stackCategories = [
  {
    title: "Agentic AI",
    description: "Agents that reason, call tools and hand off to humans, built for regulated workflows.",
    used: "McKinsey AML agents · Digital Twin platform",
    tags: ["LLMs", "Azure OpenAI", "OpenAI Agents SDK", "Responses API", "Microsoft Foundry", "Amazon Bedrock", "LangChain", "LangGraph", "MCP", "FastMCP", "Tool calling", "Structured outputs", "Prompt engineering", "Human-in-the-loop"]
  },
  {
    title: "Forward deployed",
    description: "Sitting with the client, scoping the real problem and shipping a 0-to-1 system that sticks.",
    used: "McKinsey financial-crime and lending platforms",
    tags: ["0-to-1 production systems", "Customer-facing engineering", "Technical discovery", "Solution architecture", "Rapid prototyping", "POC-to-production delivery", "Enterprise integration", "Technical scoping", "User acceptance testing (UAT)", "Production troubleshooting"]
  },
  {
    title: "RAG & data",
    description: "Grounded retrieval over policies, procedures and financial documents.",
    used: "AML hybrid retrieval · Hexaware banking RAG",
    tags: ["RAG", "Azure AI Search", "FAISS", "Sentence Transformers", "Vector embeddings", "Hybrid search", "Semantic reranking", "Document processing", "Snowflake", "PostgreSQL", "Redis", "Apache Kafka", "Data pipelines"]
  },
  {
    title: "Machine learning",
    description: "Fraud, verification and classification models running in payment operations.",
    used: "Hexaware fraud detection · beneficiary verification",
    tags: ["Scikit-learn", "XGBoost", "Random Forest", "Isolation Forest", "Logistic Regression", "PyTorch", "BERT", "Hugging Face Transformers", "NLP", "spaCy", "NLTK", "TF-IDF", "RapidFuzz", "SMOTE", "Feature engineering", "Predictive modeling"]
  },
  {
    title: "Languages & full stack",
    description: "Typed APIs and React front ends that put AI in front of real users.",
    used: "Commercial lending apps · 3D Point Cloud QA",
    tags: ["Python", "TypeScript", "JavaScript", "SQL", "Pandas", "NumPy", "Pydantic", "React", "Next.js", "FastAPI", "Flask", "REST APIs", "OpenAPI", "Microservices", "Webhooks", "Event-driven architecture", "Reusable API components", "Enterprise application integration"]
  },
  {
    title: "Cloud & DevOps",
    description: "Infrastructure as code and pipelines across Azure and AWS.",
    used: "Production deploys on AKS, EKS and SageMaker",
    tags: ["Microsoft Azure", "AWS", "AKS", "Amazon SageMaker", "Amazon S3", "AWS Lambda", "Docker", "Kubernetes", "Terraform", "Azure DevOps", "GitHub Actions", "Jenkins", "Git", "CI/CD"]
  },
  {
    title: "Evals & MLOps",
    description: "Measuring LLMs and models before and after they ship.",
    used: "Eval pipelines with 95% grounded accuracy",
    tags: ["LangSmith", "Ragas", "Promptfoo", "MLflow", "OpenTelemetry", "Amazon CloudWatch", "LLM evaluation", "Model versioning", "Pytest", "Playwright", "Postman"]
  },
  {
    title: "Security",
    description: "Identity, access and guardrails that banks sign off on.",
    used: "Legacy banking integrations via MCP",
    tags: ["Microsoft Entra ID", "OAuth 2.0", "RBAC", "AI guardrails", "AWS IAM", "Audit logging"]
  }
];

/* ---------- Ask my résumé: pre-written answers, résumé facts only ---------- */
const askAnswers = [
  {
    id: "mcp",
    keywords: ["mcp", "fastmcp", "model context protocol", "legacy", "integrat", "oauth", "rbac", "audit", "snowflake", "lineage"],
    answer: "Yes. At McKinsey & Company I integrated legacy banking systems through MCP, FastMCP, REST APIs, PostgreSQL and Snowflake, enforcing Pydantic validation, OAuth2, RBAC, data lineage and regulatory audit logging.",
    source: "McKinsey & Company · bullet 4"
  },
  {
    id: "results",
    keywords: ["result", "impact", "deliver", "achiev", "outcome", "metric", "number", "accomplish"],
    answer: "At McKinsey & Company: agentic AML workflows that cut investigation time 35%, commercial-lending apps that cut credit assessment time 40%, and LLM eval pipelines reaching 95% grounded response accuracy. At Hexaware Technologies: fraud models for a platform that reported 81% prevention of related fraud, beneficiary verification on a platform that reported 5 billion checks, and BERT classification behind a reported 27% productivity gain.",
    source: "McKinsey & Company · bullets 2, 3, 5 · Hexaware Technologies · bullets 2, 3, 4"
  },
  {
    id: "cloud",
    keywords: ["cloud", "azure", "aws", "amazon", "microsoft", "aks", "eks", "kubernetes", "terraform", "infrastructure", "devops", "sagemaker", "agentcore"],
    answer: "Azure and AWS. At McKinsey & Company I deployed production services with Bedrock AgentCore, AKS, EKS, Docker, Terraform and GitHub Actions. At Hexaware Technologies I shipped on AWS SageMaker, S3 and Lambda. Full list: Microsoft Azure, AWS, AKS, Amazon SageMaker, Amazon S3, AWS Lambda, Docker, Kubernetes, Terraform, Azure DevOps, GitHub Actions, Jenkins, Git and CI/CD.",
    source: "McKinsey & Company · bullet 6 · Hexaware Technologies · bullet 6 · Skills · Cloud & DevOps"
  },
  {
    id: "fraud",
    keywords: ["fraud", "xgboost", "isolation forest", "smote", "verification", "beneficiary", "rapidfuzz", "payment", "hexaware"],
    answer: "At Hexaware Technologies (Nov 2021 – Jul 2024) I trained fraud detection models with Scikit-learn, XGBoost, Random Forest, Isolation Forest and SMOTE for a payment verification platform that reported 81% prevention of related fraud. I also built beneficiary verification with NLTK, RapidFuzz and TF-IDF on a platform that reported 5 billion checks, and integrated real-time fraud scoring with FastAPI, SageMaker, S3 and Lambda.",
    source: "Hexaware Technologies · bullets 2, 3, 6"
  },
  {
    id: "education",
    keywords: ["education", "degree", "university", "master", "school", "study", "studied", "elmhurst", "college", "m.s"],
    answer: "Master of Science in Computer Science from Elmhurst University, Elmhurst, IL, USA, May 2026. I also published \"AI for Brain Age Prediction Using Deep Learning\" (CNN on MRI neuroimaging) in IJER.",
    source: "Education · Publication"
  },
  {
    id: "rag",
    keywords: ["rag", "retrieval", "search", "faiss", "vector", "embedding", "knowledge"],
    answer: "At McKinsey & Company, Azure AI Search hybrid retrieval behind agentic AML workflows that cut investigation time 35%. At Hexaware Technologies, RAG pipelines with Amazon Bedrock, LangChain, FAISS and Sentence Transformers for banking-procedure retrieval and source-backed investigation summaries.",
    source: "McKinsey & Company · bullet 2 · Hexaware Technologies · bullet 5"
  },
  {
    id: "evals",
    keywords: ["eval", "langsmith", "promptfoo", "ragas", "grounded", "hallucinat", "quality", "test", "playwright"],
    answer: "At McKinsey & Company I established LLM evaluation pipelines with LangSmith, Promptfoo, Pytest and Playwright, reaching 95% grounded response accuracy through structured outputs, regression testing, latency benchmarks and human-in-the-loop validation.",
    source: "McKinsey & Company · bullet 5"
  },
  {
    id: "agents",
    keywords: ["agent", "agentic", "langgraph", "aml", "anti-money", "financial crime", "foundry"],
    answer: "At McKinsey & Company I engineered agentic AML workflows with Python, LangGraph, LangChain, Azure OpenAI and Azure AI Foundry, cutting investigation time 35% through Azure AI Search hybrid retrieval.",
    source: "McKinsey & Company · bullet 2"
  },
  {
    id: "lending",
    keywords: ["lending", "credit", "claude", "bedrock", "anthropic", "fastapi", "react", "typescript", "loan", "textract"],
    answer: "At McKinsey & Company I developed commercial-lending applications with FastAPI, React, TypeScript, Amazon Textract and Claude through Amazon Bedrock, cutting credit assessment time 40% through automated financial analysis.",
    source: "McKinsey & Company · bullet 3"
  },
  {
    id: "experience",
    keywords: ["experience", "years", "role", "job", "work history", "mckinsey", "employ", "current", "forward deployed", "fde"],
    answer: "3 years in AI engineering, customer-facing solution development and enterprise integration in financial services. Forward Deployed Engineer at McKinsey & Company, USA (Jan 2026 – Present). AI Engineer at Hexaware Technologies, India (Nov 2021 – Jul 2024).",
    source: "Professional summary · Professional experience"
  },
  {
    id: "certs",
    keywords: ["certif", "az-900", "az900", "credential", "ibm", "claude 101"],
    answer: "Microsoft Certified: Azure Fundamentals (AZ-900), AI & Data Science Certification from IBM, and Claude 101 from Anthropic.",
    source: "Certifications"
  },
  {
    id: "contact",
    keywords: ["contact", "hire", "email", "reach", "available", "phone", "call"],
    answer: `Email ${EMAIL} or call +1 (815) 416-9848.`,
    source: "Contact"
  },
  {
    id: "client-deployment",
    keywords: ["client work", "client project", "client deployment", "client site", "deploy", "hosting", "hostinger", "laravel", "php", "alpha research", "sebi", "go-live", "go live", "production site", "shared hosting", "freelance"],
    answer: "Dinesh Alpha Research, a compliance-first platform for a SEBI-registered Research Analyst, built with Laxmi Vikas Bogoju. I took the Laravel 12 app from code to a live production site: I deployed it to Hostinger (PHP 8.3, MySQL, SSH, secure folder layout, cron and HTTPS), set up the GitHub Actions pipeline that runs the tests before each deploy, debugged and tested the client and admin flows before go-live, and contributed frontend (Blade, Tailwind, Alpine.js) and backend (Laravel) fixes. It's live at dineshalpharesearch.in.",
    source: "Selected work · Dinesh Alpha Research"
  }
];

const askFallback = {
  answer: `I don't have a pre-written answer for that. Email me at ${EMAIL} and I'll reply directly.`,
  source: "no match · contact"
};

/* =========================================================
   Boot
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  setupHeader();
  setupAnchorLinks();
  setupReveal();
  setupDialogClicks();
  setupMediaTriggers();
  setupConsole();
  setupCounters();
  setupMethodTrack();
  setupStack();
  setupCertificates();
  setupCommandMenu();
  setupAskResume();
  setupPointerEffects();
  setupOperatorCard();
  setupContactForm();

  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
});

/* =========================================================
   Dialog manager: stacking, Esc, focus trap, focus return
   ========================================================= */
const Dialogs = (() => {
  const stack = [];
  const timers = new WeakMap();
  const focusable = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])';

  const panelOf = (overlay) => overlay.querySelector("[data-dialog-panel]") || overlay;

  function open(overlay, { trigger = document.activeElement, focus, onClose } = {}) {
    if (!overlay || stack.some((entry) => entry.overlay === overlay)) return;
    clearTimeout(timers.get(overlay));
    overlay.hidden = false;
    stack.push({ overlay, trigger, onClose });
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add("is-open")));

    const target = typeof focus === "string" ? overlay.querySelector(focus) : focus;
    (target || overlay.querySelector(".dialog-close") || panelOf(overlay)).focus({ preventScroll: true });
  }

  function close(overlay, { returnFocus = true } = {}) {
    const index = stack.findIndex((entry) => entry.overlay === overlay);
    if (index === -1) return;
    const [entry] = stack.splice(index, 1);
    overlay.classList.remove("is-open");
    entry.onClose?.();

    const finish = () => { overlay.hidden = true; };
    if (reducedMotion()) finish();
    else timers.set(overlay, setTimeout(finish, 240));

    if (!stack.length) document.body.classList.remove("is-locked");

    const trigger = entry.trigger;
    if (returnFocus && trigger && trigger !== document.body && trigger.isConnected && !trigger.closest("[hidden]")) {
      trigger.focus({ preventScroll: true });
    }
  }

  const isOpen = (overlay) => stack.some((entry) => entry.overlay === overlay);
  const top = () => stack[stack.length - 1]?.overlay || null;
  const count = () => stack.length;

  function trapTab(event, panel) {
    const items = $$(focusable, panel).filter((el) => !el.closest("[hidden]") && el.getClientRects().length);
    if (!items.length) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (!panel.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("keydown", (event) => {
    const overlay = top();
    if (!overlay) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close(overlay);
    } else if (event.key === "Tab") {
      trapTab(event, panelOf(overlay));
    }
  });

  return { open, close, isOpen, top, count };
})();

function setupDialogClicks() {
  document.addEventListener("click", (event) => {
    const dismiss = event.target.closest("[data-dialog-dismiss]");
    if (!dismiss) return;
    const overlay = dismiss.closest(".overlay");
    if (overlay) Dialogs.close(overlay);
  });
}

/* =========================================================
   Header: scrolled state, mobile menu, active section
   ========================================================= */
function setupHeader() {
  const header = $("#site-header");
  const nav = $("#primary-nav");
  const toggle = $("#menu-toggle");
  const links = $$("#nav-links a");

  let ticking = false;
  const updateScrolled = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  };
  updateScrolled();
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrolled);
    }
  }, { passive: true });

  const setMenu = (open, { focusToggle = false } = {}) => {
    nav?.classList.toggle("is-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (!open && focusToggle) toggle?.focus();
  };

  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (window.innerWidth > 1100) setMenu(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !Dialogs.count() && nav?.classList.contains("is-open")) setMenu(false, { focusToggle: true });
  });
  document.addEventListener("click", (event) => {
    if (nav?.classList.contains("is-open") && !header.contains(event.target)) setMenu(false);
  });

  // Highlight the link for the section in view.
  const sections = links.map((link) => $(link.getAttribute("href"))).filter(Boolean);
  const setActive = (id) => {
    links.forEach((link) => {
      const active = id && link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", Boolean(active));
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((section) => observer.observe(section));

  // Above the first section nothing is active.
  const hero = $("#top");
  if (hero) {
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setActive(null);
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }
}

/* ---------- Smooth in-page navigation ---------- */
function smoothScrollTo(targetY, onComplete) {
  const startY = window.scrollY;
  const distance = targetY - startY;

  if (reducedMotion() || Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    onComplete?.();
    return;
  }

  const duration = Math.min(980, Math.max(520, Math.abs(distance) * 0.4));
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
    else onComplete?.();
  };
  requestAnimationFrame(step);
}

function scrollToSection(hash) {
  const target = hash === "#top" ? $("#top") : $(hash);
  if (!target) return;
  const header = $("#site-header");
  const offset = hash === "#top" ? 0 : (header?.offsetHeight || 72) + 16;
  const destination = hash === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

  smoothScrollTo(destination, () => {
    history.pushState(null, "", hash);
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
  });
}

function setupAnchorLinks() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#" || !$(hash)) return;
    event.preventDefault();
    scrollToSection(hash);
  });
}

/* =========================================================
   Reveal on scroll (staggered 60ms per batch)
   ========================================================= */
function setupReveal() {
  const items = $$(".reveal");
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, index) => {
        entry.target.style.setProperty("--d", `${Math.min(index * 60, 480)}ms`);
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  items.forEach((el) => observer.observe(el));
}

/* Run a rAF loop only while an element is on screen. */
function whileVisible(element, { onStart, onStop }, options = { threshold: 0.15 }) {
  let visible = false;
  const update = () => {
    const shouldRun = visible && !document.hidden;
    if (shouldRun) onStart();
    else onStop();
  };
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    update();
  }, options).observe(element);
  document.addEventListener("visibilitychange", update);
}

/* =========================================================
   Hero console: types 8 lines, ~600ms apart, 3s hold, loop
   ========================================================= */
function setupConsole() {
  const consoleEl = $("#agent-console");
  if (!consoleEl || reducedMotion()) return;

  const lines = $$(".tl", consoleEl);
  const START = 600;
  const STEP = 600;
  const HOLD = 3000;
  const TOTAL = START + STEP * (lines.length - 1) + HOLD;

  consoleEl.classList.add("is-animating");

  let raf = 0;
  let origin = 0;
  let elapsedAtStop = 0;
  let shown = -1;

  const frame = (now) => {
    const t = (now - origin) % TOTAL;
    const count = t < START ? 0 : Math.min(lines.length, Math.floor((t - START) / STEP) + 1);
    if (count !== shown) {
      lines.forEach((line, i) => line.classList.toggle("is-typed", i < count));
      shown = count;
    }
    raf = requestAnimationFrame(frame);
  };

  whileVisible(consoleEl, {
    onStart: () => {
      if (raf) return;
      origin = performance.now() - elapsedAtStop;
      raf = requestAnimationFrame(frame);
    },
    onStop: () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
      elapsedAtStop = (performance.now() - origin) % TOTAL;
    }
  }, { threshold: 0 });
}

/* =========================================================
   Results: count up once, 2.4s ease-out
   ========================================================= */
function setupCounters() {
  const counters = $$("[data-count]");
  if (!counters.length || reducedMotion()) return;

  const strip = counters[0].closest(".results") || counters[0];
  const render = (eased) => {
    counters.forEach((el) => {
      el.textContent = `${Math.round(Number(el.dataset.count) * eased)}${el.dataset.suffix || ""}`;
    });
  };
  render(0);

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    const duration = 2400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      render(easeOutCubic(progress));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.4 });
  observer.observe(strip);
}

/* =========================================================
   How I deploy: fill line + traveling dot, 5s loop
   ========================================================= */
function setupMethodTrack() {
  const track = $("#method-track");
  if (!track) return;
  const steps = $$(".step", track);
  const vertical = window.matchMedia("(max-width: 860px)");

  const measure = () => {
    if (vertical.matches && steps.length > 1) {
      const length = steps[steps.length - 1].offsetTop - steps[0].offsetTop;
      track.style.setProperty("--track-len", `${length}px`);
    } else {
      track.style.removeProperty("--track-len");
    }
  };
  measure();
  window.addEventListener("resize", measure);
  vertical.addEventListener?.("change", measure);
  if (document.fonts?.ready) document.fonts.ready.then(measure);

  const lightUpTo = (p) => {
    steps.forEach((step, i) => {
      step.classList.toggle("is-lit", p >= i / (steps.length - 1) - 0.002);
    });
  };

  if (reducedMotion()) {
    track.classList.add("is-static");
    track.style.setProperty("--p", "1");
    lightUpTo(1);
    return;
  }

  const LOOP = 5000;
  const TRAVEL = 4000;
  let raf = 0;
  let origin = 0;
  let elapsedAtStop = 0;

  const frame = (now) => {
    const t = (now - origin) % LOOP;
    const p = easeInOutCubic(clamp01(t / TRAVEL));
    const fade = 1 - clamp01((t - TRAVEL - 300) / 600);
    track.style.setProperty("--p", p.toFixed(4));
    track.style.setProperty("--fade", fade.toFixed(3));
    lightUpTo(fade > 0.05 ? p : -1);
    raf = requestAnimationFrame(frame);
  };

  whileVisible(track, {
    onStart: () => {
      if (raf) return;
      origin = performance.now() - elapsedAtStop;
      raf = requestAnimationFrame(frame);
    },
    onStop: () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
      elapsedAtStop = (performance.now() - origin) % LOOP;
    }
  });
}

/* =========================================================
   Stack: auto-playing categories, tabs, marquees
   ========================================================= */
function setupStack() {
  const tabs = $$("#stack-tabs .cat");
  const panel = $("#stack-panel");
  const label = $("#stack-label");
  const title = $("#stack-cat-title");
  const description = $("#stack-desc");
  const tagList = $("#stack-tags");
  const used = $("#stack-used");
  if (!tabs.length || !panel) return;

  const DURATION = 3600;
  const total = stackCategories.length;
  let index = 0;
  let selected = false;
  const autoplay = !reducedMotion();
  let raf = 0;
  let origin = 0;
  let elapsedAtStop = 0;

  const setLabel = () => {
    const state = selected ? "selected" : autoplay ? "auto-playing · click to explore" : "click to explore";
    label.textContent = `${pad2(index + 1)} / ${pad2(total)} · ${state}`;
  };

  const setProgress = (value) => {
    tabs.forEach((tab, i) => {
      tab.querySelector(".cat-bar")?.style.setProperty("--prog", i === index ? value.toFixed(4) : "0");
    });
  };

  const render = (next, { focus = false, animate = true } = {}) => {
    index = (next + total) % total;
    const category = stackCategories[index];

    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    panel.setAttribute("aria-labelledby", tabs[index].id);
    title.textContent = category.title;
    description.textContent = category.description;
    used.textContent = category.used;
    tagList.replaceChildren(...category.tags.map((tag, i) => {
      const item = document.createElement("li");
      item.className = animate && !reducedMotion() ? "chip tag-in" : "chip";
      item.style.setProperty("--d", `${i * 90}ms`);
      item.textContent = tag;
      return item;
    }));
    setLabel();
    setProgress(selected ? 1 : 0);

    if (focus) tabs[index].focus();
    if (window.innerWidth <= 860) {
      const tab = tabs[index];
      const strip = tab.parentElement;
      const left = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
      strip.scrollTo({ left, behavior: reducedMotion() ? "auto" : "smooth" });
    }
  };

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const select = (i, options) => {
    selected = true;
    stop();
    render(i, options);
  };

  const frame = (now) => {
    const progress = (now - origin) / DURATION;
    if (progress >= 1) {
      origin = now;
      render(index + 1);
      setProgress(0);
    } else {
      setProgress(progress);
    }
    raf = requestAnimationFrame(frame);
  };

  tabs.forEach((tab, i) => tab.addEventListener("click", () => select(i)));

  $("#stack-tabs")?.addEventListener("keydown", (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (event.key in keys) {
      event.preventDefault();
      select(index + keys[event.key], { focus: true });
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0, { focus: true });
    } else if (event.key === "End") {
      event.preventDefault();
      select(total - 1, { focus: true });
    }
  });

  render(0, { animate: false });

  if (autoplay) {
    whileVisible(panel, {
      onStart: () => {
        if (raf || selected) return;
        origin = performance.now() - elapsedAtStop;
        raf = requestAnimationFrame(frame);
      },
      onStop: () => {
        if (!raf) return;
        elapsedAtStop = Math.min(performance.now() - origin, DURATION);
        stop();
      }
    });
  }

  buildMarquees();
}

function buildMarquees() {
  const host = $("#stack-marquees");
  if (!host) return;
  const allTags = [...new Set(stackCategories.flatMap((category) => category.tags))];
  const rows = [allTags.filter((_, i) => i % 2 === 0), allTags.filter((_, i) => i % 2 === 1)];

  rows.forEach((tags, rowIndex) => {
    const row = document.createElement("div");
    row.className = rowIndex === 1 ? "marquee is-reverse" : "marquee";
    const track = document.createElement("ul");
    track.className = "marquee-track";
    [false, true].forEach((duplicate) => {
      tags.forEach((tag) => {
        const item = document.createElement("li");
        item.className = duplicate ? "chip is-dup" : "chip";
        item.textContent = tag;
        track.append(item);
      });
    });
    row.append(track);
    host.append(row);
  });
}

/* =========================================================
   Certifications: filter + count + fade-rise
   ========================================================= */
function setupCertificates() {
  const buttons = $$(".filter-btn");
  const cards = $$("#cert-grid .cert-card");
  const count = $("#cert-count");

  const apply = (filter) => {
    let shown = 0;
    cards.forEach((card) => {
      const categories = (card.dataset.category || "").split(/\s+/);
      const match = filter === "all" || categories.includes(filter);
      card.hidden = !match;
      card.classList.remove("cert-pop");
      if (match) {
        card.classList.add("is-visible");
        card.style.setProperty("--d", `${Math.min(shown * 50, 400)}ms`);
        shown += 1;
      }
    });
    if (count) count.textContent = String(shown);

    if (!reducedMotion()) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        cards.forEach((card) => { if (!card.hidden) card.classList.add("cert-pop"); });
      }));
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      apply(button.dataset.filter || "all");
    });
  });
}

/* =========================================================
   PDF / certificate / video pop-ups and case studies
   ========================================================= */
function setupMediaTriggers() {
  const pdfModal = $("#pdfModal");
  const pdfViewer = $("#pdfViewer");
  const certModal = $("#certModal");
  const certImage = $("#certModalImage");
  const videoModal = $("#videoModal");
  const videoPlayer = $("#videoPlayer");

  const openPdf = (file, trigger) => {
    if (!file) return;
    if (window.innerWidth <= 680) {
      window.open(file, "_blank", "noopener,noreferrer");
      return;
    }
    if (pdfViewer) pdfViewer.src = `${file}#toolbar=0&navpanes=0&view=FitH`;
    Dialogs.open(pdfModal, {
      trigger,
      onClose: () => { if (pdfViewer) pdfViewer.src = "about:blank"; }
    });
  };

  const openCert = (src, alt, trigger) => {
    if (!src || !certImage) return;
    certImage.src = src;
    certImage.alt = alt || "Certificate preview";
    Dialogs.open(certModal, {
      trigger,
      onClose: () => { certImage.removeAttribute("src"); }
    });
  };

  const openVideo = (src, trigger) => {
    if (!src || !videoPlayer) return;
    videoPlayer.src = src;
    videoPlayer.load();
    Dialogs.open(videoModal, {
      trigger,
      onClose: () => {
        videoPlayer.pause();
        videoPlayer.removeAttribute("src");
        videoPlayer.load();
      }
    });
    videoPlayer.play().catch(() => {});
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-pdf], [data-video], [data-cert], [data-case-study], [data-open]");
    if (!trigger) return;

    if (trigger.dataset.pdf) openPdf(trigger.dataset.pdf, trigger);
    else if (trigger.dataset.video) openVideo(trigger.dataset.video, trigger);
    else if (trigger.dataset.cert) openCert(trigger.dataset.cert, trigger.dataset.certAlt, trigger);
    else if (trigger.dataset.caseStudy) openCaseStudy(trigger.dataset.caseStudy, trigger);
    else if (trigger.dataset.open === "cmdk") openCommandMenu(trigger);
    else if (trigger.dataset.open === "ask") openAskResume(trigger);
  });
}

function buildProjectLink(link) {
  const isButton = link.type === "pdf" || link.type === "video";
  const el = document.createElement(isButton ? "button" : "a");
  el.className = "link-pill";

  const icons = { github: "fab fa-github", live: "fas fa-arrow-up-right-from-square", pdf: "far fa-file-pdf", video: "fas fa-play" };
  const icon = document.createElement("i");
  icon.className = icons[link.type] || "fas fa-link";
  icon.setAttribute("aria-hidden", "true");

  const defaultLabels = { github: "GitHub", live: "Live" };
  const text = document.createTextNode(link.label || defaultLabels[link.type] || "Open");
  el.append(icon, text);

  if (isButton) {
    el.type = "button";
    if (link.type === "pdf") el.dataset.pdf = link.file;
    else el.dataset.video = link.file;
  } else {
    el.href = link.href;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = " ↗";
    el.append(arrow);
  }
  return el;
}

function openCaseStudy(id, trigger) {
  const study = projectCaseStudies[id];
  const meta = projectMeta[id];
  const modal = $("#project-case-study-modal");
  if (!study || !meta || !modal) return;

  const label = $("#case-study-label");
  label.textContent = `Engineering case study · ${meta.label}`;
  label.classList.toggle("is-coral", Boolean(meta.coral));
  label.classList.toggle("is-iris", !meta.coral);
  $("#case-study-title").textContent = meta.title;
  $("#case-study-problem").textContent = study.problem;
  $("#case-study-contribution").textContent = study.contribution;
  $("#case-study-outcome").textContent = study.outcome;

  const image = $("#case-study-image");
  const media = image?.parentElement;
  if (image && meta.image) {
    image.onerror = () => { media.hidden = true; };
    image.src = meta.image;
    image.alt = meta.alt || meta.title;
    media.hidden = false;
  } else if (media) {
    media.hidden = true;
  }

  $("#case-study-pipeline").replaceChildren(...study.pipeline.map((step) => {
    const item = document.createElement("span");
    item.className = "pipeline-step";
    item.textContent = step;
    return item;
  }));

  $("#case-study-links").replaceChildren(...meta.links.map(buildProjectLink));

  const panel = $("#project-case-study");
  panel.scrollTop = 0;
  Dialogs.open(modal, { trigger, focus: panel });
}

/* =========================================================
   Command menu (⌘K / Ctrl+K)
   ========================================================= */
let openCommandMenu = () => {};

function setupCommandMenu() {
  const overlay = $("#cmdk");
  const input = $("#cmdk-input");
  const list = $("#cmdk-list");
  if (!overlay || !input || !list) return;

  const goTo = (hash) => () => scrollToSection(hash);
  const commands = [
    { group: "Go to", label: "Method", hint: "01", keywords: "how i deploy process", run: goTo("#method"), keepFocus: true },
    { group: "Go to", label: "Deployments", hint: "02", keywords: "experience mckinsey hexaware jobs", run: goTo("#deployments"), keepFocus: true },
    { group: "Go to", label: "Work", hint: "03", keywords: "projects case studies", run: goTo("#work"), keepFocus: true },
    { group: "Go to", label: "Stack", hint: "04", keywords: "skills tools", run: goTo("#stack"), keepFocus: true },
    { group: "Go to", label: "Credentials", hint: "05", keywords: "education certifications publication", run: goTo("#credentials"), keepFocus: true },
    { group: "Go to", label: "Contact", hint: "06", keywords: "email message form", run: goTo("#contact"), keepFocus: true },
    { group: "Actions", label: "Copy email", hint: EMAIL, keywords: "mail address clipboard", run: copyEmail },
    { group: "Actions", label: "Download résumé", hint: "PDF", keywords: "resume cv pdf", run: downloadResume },
    { group: "Links", label: "Open GitHub", hint: "github.com", keywords: "code repositories", run: () => window.open(PROFILE_LINKS.github, "_blank", "noopener,noreferrer") },
    { group: "Links", label: "Open LinkedIn", hint: "linkedin.com", keywords: "profile social", run: () => window.open(PROFILE_LINKS.linkedin, "_blank", "noopener,noreferrer") }
  ];

  const normalize = (value) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  let visible = commands;
  let active = 0;

  const render = () => {
    const query = normalize(input.value);
    visible = commands.filter((cmd) => !query || normalize(`${cmd.group} ${cmd.label} ${cmd.keywords} ${cmd.hint}`).includes(query));
    active = Math.min(active, Math.max(visible.length - 1, 0));

    const nodes = [];
    let lastGroup = "";
    visible.forEach((cmd, i) => {
      if (cmd.group !== lastGroup) {
        const heading = document.createElement("li");
        heading.className = "cmdk-group";
        heading.setAttribute("role", "presentation");
        heading.textContent = cmd.group;
        nodes.push(heading);
        lastGroup = cmd.group;
      }
      const option = document.createElement("li");
      option.className = "cmdk-option";
      option.id = `cmdk-opt-${i}`;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", String(i === active));
      option.dataset.index = String(i);

      const label = document.createElement("span");
      label.className = "cmdk-label";
      label.textContent = cmd.label;
      const hint = document.createElement("span");
      hint.className = "cmdk-hint";
      hint.textContent = cmd.hint;
      option.append(label, hint);
      nodes.push(option);
    });

    if (!visible.length) {
      const empty = document.createElement("li");
      empty.className = "cmdk-empty";
      empty.setAttribute("role", "presentation");
      empty.textContent = "No matching commands.";
      nodes.push(empty);
    }

    list.replaceChildren(...nodes);
    syncActive();
  };

  const syncActive = () => {
    $$(".cmdk-option", list).forEach((option) => {
      option.setAttribute("aria-selected", String(Number(option.dataset.index) === active));
    });
    const current = $(`#cmdk-opt-${active}`, list);
    if (current) {
      input.setAttribute("aria-activedescendant", current.id);
      current.scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  };

  const run = (cmd) => {
    if (!cmd) return;
    Dialogs.close(overlay, { returnFocus: !cmd.keepFocus });
    cmd.run();
  };

  input.addEventListener("input", () => { active = 0; render(); });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!visible.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      active = (active + step + visible.length) % visible.length;
      syncActive();
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(visible[active]);
    }
  });

  list.addEventListener("click", (event) => {
    const option = event.target.closest(".cmdk-option");
    if (option) run(visible[Number(option.dataset.index)]);
  });
  list.addEventListener("mousemove", (event) => {
    const option = event.target.closest(".cmdk-option");
    if (!option) return;
    const index = Number(option.dataset.index);
    if (index !== active) {
      active = index;
      syncActive();
    }
  });

  openCommandMenu = (trigger = document.activeElement) => {
    input.value = "";
    active = 0;
    render();
    Dialogs.open(overlay, { trigger, focus: input });
  };

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (Dialogs.isOpen(overlay)) Dialogs.close(overlay);
      else if (!Dialogs.count()) openCommandMenu();
    }
  });
}

async function copyEmail() {
  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(EMAIL);
      copied = true;
    }
  } catch (error) {
    copied = false;
  }

  if (!copied) {
    const field = document.createElement("textarea");
    field.value = EMAIL;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
    field.remove();
  }

  showToast(copied ? "Copied" : `Copy failed · ${EMAIL}`);
}

function downloadResume() {
  const link = document.createElement("a");
  link.href = RESUME_PDF;
  link.download = "";
  document.body.append(link);
  link.click();
  link.remove();
}

let toastTimer = 0;
function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 1800);
}

/* =========================================================
   Ask my résumé
   ========================================================= */
let openAskResume = () => {};

function setupAskResume() {
  const overlay = $("#ask");
  const log = $("#ask-log");
  const form = $("#ask-form");
  const input = $("#ask-input");
  const live = $("#ask-live");
  if (!overlay || !log || !form || !input) return;

  let typing = null;

  const normalize = (value) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const match = (question) => {
    const q = normalize(question);
    let best = null;
    let bestScore = 0;
    askAnswers.forEach((entry) => {
      const score = entry.keywords.reduce((sum, keyword) => {
        const needle = normalize(keyword);
        if (needle.length <= 3) return sum + (new RegExp(`\\b${needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(q) ? 1 : 0);
        return sum + (q.includes(needle) ? 1 : 0);
      }, 0);
      if (score > bestScore) {
        best = entry;
        bestScore = score;
      }
    });
    return best || askFallback;
  };

  const scrollLog = () => { log.scrollTop = log.scrollHeight; };

  const finishTyping = () => {
    if (!typing) return;
    cancelAnimationFrame(typing.raf);
    typing.done();
    typing = null;
  };

  const ask = (question, forcedId) => {
    const text = question.trim();
    if (!text) return;
    finishTyping();

    const entry = (forcedId && askAnswers.find((item) => item.id === forcedId)) || match(text);

    const q = document.createElement("p");
    q.className = "ask-q";
    q.textContent = text;

    const a = document.createElement("p");
    a.className = "ask-a";
    a.setAttribute("aria-hidden", "true");

    const src = document.createElement("p");
    src.className = "ask-src";
    src.textContent = `source: ${entry.source}`;
    src.hidden = true;

    log.append(q, a, src);
    if (live) live.textContent = `${entry.answer} Source: ${entry.source}.`;

    const done = () => {
      a.textContent = entry.answer;
      a.removeAttribute("aria-hidden");
      src.hidden = false;
      scrollLog();
    };

    if (reducedMotion()) {
      done();
      return;
    }

    const caret = document.createElement("span");
    caret.className = "ask-caret";
    const textNode = document.createTextNode("");
    a.append(textNode, caret);

    const CHAR_MS = 14;
    const start = performance.now();
    let shown = 0;
    const tick = (now) => {
      const n = Math.min(entry.answer.length, Math.floor((now - start) / CHAR_MS));
      if (n !== shown) {
        shown = n;
        textNode.data = entry.answer.slice(0, n);
        scrollLog();
      }
      if (n < entry.answer.length) {
        typing.raf = requestAnimationFrame(tick);
      } else {
        typing = null;
        done();
      }
    };
    typing = { raf: requestAnimationFrame(tick), done };
    scrollLog();
  };

  $$("[data-ask]", overlay).forEach((chip) => {
    chip.addEventListener("click", () => ask(chip.textContent || "", chip.dataset.ask));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    ask(input.value);
    input.value = "";
  });

  openAskResume = (trigger = document.activeElement) => {
    Dialogs.open(overlay, { trigger, focus: input, onClose: finishTyping });
  };
}

/* =========================================================
   Pointer glow on cards + magnetic buttons (desktop only)
   ========================================================= */
function setupPointerEffects() {
  if (!finePointer.matches || reducedMotion()) return;

  let pendingCard = null;
  let pendingEvent = null;
  let queued = false;

  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest?.(".card");
    if (!card) return;
    pendingCard = card;
    pendingEvent = event;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const bounds = pendingCard.getBoundingClientRect();
      pendingCard.style.setProperty("--mx", `${pendingEvent.clientX - bounds.left}px`);
      pendingCard.style.setProperty("--my", `${pendingEvent.clientY - bounds.top}px`);
    });
  }, { passive: true });

  $$(".btn, .link-pill, .icon-link").forEach((button) => {
    let raf = 0;
    button.addEventListener("pointermove", (event) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const bounds = button.getBoundingClientRect();
        const dx = (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2);
        const dy = (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2);
        button.style.transform = `translate(${(dx * 5).toFixed(2)}px, ${(dy * 4).toFixed(2)}px)`;
      });
    });
    button.addEventListener("pointerleave", () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      button.style.transform = "";
    });
  });
}

/* =========================================================
   Operator card: tilts up to ±4deg with the pointer over the hero
   ========================================================= */
function setupOperatorCard() {
  const hero = $("#top");
  const card = $("#operator-card");
  if (!hero || !card || !finePointer.matches || reducedMotion()) return;

  const MAX = 4;
  let raf = 0;
  let x = 0;
  let y = 0;

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1));
    y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1));
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      card.style.setProperty("--tilt-x", `${(-y * MAX).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * MAX).toFixed(2)}deg`);
    });
  }, { passive: true });

  hero.addEventListener("pointerleave", () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  });
}

/* =========================================================
   Contact form (EmailJS, unchanged keys and IDs)
   ========================================================= */
function setupContactForm() {
  const form = $("#contact-form");
  const status = $("#form-status");
  if (!form || !status) return;

  if (window.emailjs) window.emailjs.init("3VUrI-ZOiQMtlfBpi");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    submit?.setAttribute("disabled", "true");
    status.classList.remove("error");
    status.textContent = "Sending your message...";

    if (!window.emailjs) {
      status.classList.add("error");
      status.textContent = `The message service is unavailable. Please email me at ${EMAIL}.`;
      submit?.removeAttribute("disabled");
      return;
    }

    try {
      await window.emailjs.sendForm("service_cqe16o7", "template_2rytli9", form);
      status.textContent = "Thank you, your message was sent successfully.";
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      status.classList.add("error");
      status.textContent = `The message could not be sent. Please email me at ${EMAIL}.`;
    } finally {
      submit?.removeAttribute("disabled");
    }
  });
}
