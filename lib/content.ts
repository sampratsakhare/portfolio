/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to update text, links, projects, and FAQ.
 *
 *  Anything marked `placeholder: true` (or with a "PLACEHOLDER"
 *  comment) renders with a dashed "Placeholder" tag on the site so
 *  it is easy to spot. Replace the value, then delete the flag.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Samprat Sakhare",
  fullName: "Samprat Ramesh Sakhare",
  initials: "SS",
  title: "Data Engineer & Analyst",
  location: "Los Angeles",
  locationNote: "Open to relocation / remote",
  timezone: "America/Los_Angeles",
  availability: "Open to full-time roles",
  tagline: "I build reliable data pipelines and turn raw data into dashboards and decisions people trust.",
  email: "sampratsakhare1501@gmail.com",
  phone: "+1 (626) 545-1520",
  phoneHref: "tel:+16265451520",
  linkedin: "https://www.linkedin.com/in/samprat-sakhare",
  github: "https://github.com/sampratsakhare",
  resume: "/Samprat_Sakhare_Resume.pdf",
  // Small personal touch shown in the hero. Edit freely.
  currently: "Shipping pipelines, tuning dashboards & watching F1 qualifying",
  // Canonical site address (used for SEO / link previews) on every host, including the GitHub Pages
  // mirror. samprat.io redirects to www, so the www address avoids a redirect. Set NEXT_PUBLIC_SITE_URL
  // to override.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.samprat.io",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "FAQ", href: "#faq" },
];

export const intro = {
  bio: [
    "I'm Samprat, a data engineer and analyst with an M.S. in Computer Science from Cal State LA (3.9 GPA). I care about the whole path data takes: ingesting it cleanly, modeling it so it can be trusted, and turning it into dashboards that change what a team does next.",
    "Before grad school I spent two internships in Pune building MySQL databases, ETL workflows, and Power BI dashboards for marketing teams. Most recently I coached 120+ students through Python, SQL, and Power BI as a Supplemental Instruction Leader.",
  ],
  values: [
    {
      title: "Reliable pipelines",
      body: "Explicit schemas, idempotent loads, and data-quality checks, so reruns are boring and numbers don't drift.",
    },
    {
      title: "Clear dashboards",
      body: "KPIs chosen on purpose, layouts that answer a question in five seconds, and models that stay fast.",
    },
    {
      title: "Decisions backed by data",
      body: "Honest baselines, leakage-safe evaluation, and findings written as recommendations, not just charts.",
    },
  ],
  stats: [
    { value: 120, suffix: "+", label: "Students mentored in data analysis" },
    { value: 100, suffix: "K+", label: "Record datasets designed for coursework" },
    { value: 48, suffix: "", label: "F1 races modeled across 2024–25" },
    { value: 11.3, suffix: "%", decimals: 1, label: "MAE improvement over baseline" },
  ],
};

export const services = [
  {
    title: "Data Engineering",
    body: "Batch and event-driven pipelines from API to warehouse, with layered raw → staging → mart models, deterministic IDs, and automated quality checks.",
    tags: ["Python", "SQL", "BigQuery", "Pub/Sub", "ETL/ELT"],
  },
  {
    title: "Analytics & BI",
    body: "KPI design and interactive dashboards that give teams one trusted view of performance, from campaign funnels to inventory health.",
    tags: ["Power BI", "Tableau", "Excel · Power Query", "PostgreSQL"],
  },
  {
    title: "Machine Learning",
    body: "Feature engineering and gradient-boosted models evaluated the honest way: chronological holdouts, real baselines, and tested code.",
    tags: ["LightGBM", "Scikit-learn", "Pandas", "NumPy"],
  },
  {
    title: "Cloud & Infra",
    body: "Containerized services on GCP, infrastructure as code, and CI that runs tests and coverage on every push.",
    tags: ["GCP", "Cloud Run", "Docker", "Terraform", "GitHub Actions"],
  },
];

/**
 * To add a project, append an object to `projects`. Every card automatically
 * joins the sticky stack in "Selected work" (numbering and colors update too).
 */
export type Project = {
  slug: string;
  title: string;
  /** Short label in the card's top-right corner */
  type: string;
  /** Mono one-liner under the big title */
  subtitle: string;
  /** 1–2 sentence description shown on the card (keep it short) */
  blurb: string;
  /** The single big accent number on the card */
  heroMetric: { value: string; label: string };
  /** 3–5 tags shown on the card; the full list is in the case-study panel */
  cardTags: string[];
  category: string;
  flagship?: boolean;
  /** Full case-study panel content */
  summary: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  tags: string[];
  links: { label: string; href: string; placeholder?: boolean }[];
  /** Screenshot in /public (e.g. "/projects/f1.png"). If omitted, `visual` art is shown. */
  image?: string;
  /** CSS object-position for the screenshot when the card crops it, e.g. "right center". */
  imageFocus?: string;
  visual?: "f1" | "retail";
};

export const projects: Project[] = [
  {
    slug: "f1-race-intelligence",
    title: "F1 Race Intelligence",
    type: "Case study",
    subtitle: "End-to-end GCP data platform + ML · 2024–25 seasons",
    blurb:
      "Formula 1 timing data landed in BigQuery through an idempotent, replayable pipeline, then turned into leakage-safe finishing-position predictions.",
    heroMetric: { value: "11.3%", label: "lower MAE than the starting-grid baseline" },
    cardTags: ["BigQuery", "Pub/Sub", "Cloud Run", "LightGBM", "Terraform"],
    category: "Data Engineering · ML Platform",
    flagship: true,
    summary:
      "An end-to-end cloud data platform on GCP that ingests Formula 1 telemetry from OpenF1, models it in BigQuery, and predicts finishing positions with a leakage-safe LightGBM model.",
    highlights: [
      "OpenF1 → GCS → BigQuery with explicit schemas, idempotent ingestion, raw/staging/mart layers, and automated data-quality checks.",
      "Replayable event pipeline on Pub/Sub + Cloud Run using durable watermarks and deterministic event IDs, so retries never duplicate data.",
      "LightGBM trained on chronological race holdouts: MAE 2.70 vs. 3.04 for the starting-grid baseline.",
      "Streamlit dashboard covering 48 races across 2024–2025; 63 tests, 78% coverage, CI on every push.",
    ],
    metrics: [
      { value: "11.3%", label: "Lower MAE vs. grid baseline" },
      { value: "63", label: "Automated tests" },
      { value: "78%", label: "Test coverage" },
    ],
    tags: [
      "Python",
      "SQL",
      "BigQuery",
      "GCS",
      "Pub/Sub",
      "Cloud Run",
      "LightGBM",
      "Streamlit",
      "Docker",
      "Terraform",
      "GitHub Actions",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sampratsakhare/f1-race-intelligence" },
      // PLACEHOLDER: replace href with your deployed Streamlit URL and remove `placeholder`.
      { label: "Live demo", href: "#", placeholder: true },
    ],
    visual: "f1",
  },
  {
    slug: "retail-supply-chain",
    title: "Retail Supply Chain & Inventory Intelligence",
    type: "Analytics",
    subtitle: "Retail analytics database · PostgreSQL + Tableau",
    blurb:
      "A normalized six-table retail database and analysis suite that turns sales and inventory data into restocking and supplier decisions.",
    heroMetric: { value: "25+", label: "analytical SQL queries with CTEs & window functions" },
    cardTags: ["PostgreSQL", "SQL", "Pandas", "Tableau"],
    category: "Analytics · SQL · BI",
    summary:
      "A normalized PostgreSQL retail database and analysis suite that turns sales and inventory data into concrete restocking and supplier recommendations.",
    highlights: [
      "6-table normalized schema spanning sales, inventory, products, stores, suppliers, and purchase orders.",
      "25+ SQL queries with joins, CTEs, and window functions covering revenue, inventory turnover, stockouts, and supplier performance.",
      "Interactive Tableau dashboards plus Pandas/NumPy workflows that translate findings into inventory actions.",
    ],
    metrics: [
      { value: "6", label: "Normalized tables" },
      { value: "25+", label: "Analytical SQL queries" },
    ],
    tags: ["PostgreSQL", "SQL", "Python", "Pandas", "NumPy", "Tableau", "Jupyter"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sampratsakhare/retail-supply-chain-inventory-intelligence",
      },
    ],
    visual: "retail",
  },
  {
    slug: "crop-expert",
    title: "Crop Expert",
    type: "Full-stack ML",
    subtitle: "Plant leaf disease detector · with Monish Patalay",
    blurb:
      "Upload a photo of a potato leaf and get a diagnosis in under a second: a CNN trained on 9,612 PlantVillage images, served by a FastAPI backend to a Vite + React app.",
    heroMetric: { value: "94.9%", label: "test accuracy on a held-out 10% split" },
    cardTags: ["TensorFlow", "Keras", "FastAPI", "React", "TypeScript"],
    category: "Machine Learning · Computer Vision",
    summary:
      "A full-stack plant leaf disease detector, built with Monish Patalay. A 6-block convolutional network classifies leaf photos, a FastAPI service runs inference, and a Vite + React frontend handles upload, sample leaves, and a plain-language diagnosis with a confidence score.",
    highlights: [
      "Trained a 6-block Keras CNN (184K parameters) on 9,612 PlantVillage images across 8 pepper, potato, and tomato classes, with an 80/10/10 train/validation/test split.",
      "Resizing, rescaling, and flip/rotation augmentation are built into the model as layers, so training and inference apply the same preprocessing.",
      "FastAPI service with a POST /predict endpoint and environment-driven CORS. It is deployed on Render, and a scheduled GitHub Action keeps it warm.",
      "Vite + React + TypeScript frontend with drag-and-drop upload, a sample-leaf gallery, a confidence meter, and next steps for each disease.",
      "Documented limitations in the README: a single test split rather than cross-validation, and unused output units in the model that the API removes before choosing a class.",
    ],
    metrics: [
      { value: "94.9%", label: "Test accuracy" },
      { value: "9,612", label: "Training images" },
      { value: "<1s", label: "Per diagnosis" },
    ],
    tags: ["Python", "TensorFlow", "Keras", "FastAPI", "React", "TypeScript", "Vite", "Render", "GitHub Actions"],
    links: [
      { label: "GitHub", href: "https://github.com/sampratsakhare/Crop-Expert" },
      { label: "Live demo", href: "https://crop-expert.samprat.io" },
    ],
    image: "/projects/crop-expert.webp",
    imageFocus: "85% center",
  },
  {
    slug: "cook-meal-planner",
    title: "Cook: AI Meal Planner",
    type: "Full-stack AI",
    subtitle: "Weekly meal planner · with Monish Patalay",
    blurb:
      "A full-stack weekly meal planner: recipe search across two providers, daily nutrition totals, and Milo, an AI assistant that drafts a seven-day plan you approve slot by slot.",
    heroMetric: { value: "28", label: "REST endpoints behind JWT auth" },
    cardTags: ["React", "Express", "MongoDB", "Llama 3.3 70B", "Vercel"],
    category: "Full-stack · AI · APIs",
    summary:
      "A full-stack meal-planning platform, built with Monish Patalay. A React client talks to a protected Express API backed by MongoDB Atlas. Recipe data comes from Spoonacular and TheMealDB, and Meta Llama 3.3 70B (via OpenRouter) generates meal plans and nutrition estimates.",
    highlights: [
      "Recipe search queries Spoonacular and TheMealDB concurrently, normalizes both into one recipe format, and deduplicates the results; if one provider fails, the other's results still come back.",
      "Nutrition estimates are generated in batches by the LLM, validated against a strict JSON schema, and cached in MongoDB, so a meal is estimated once and reused.",
      "Milo, the AI planner, returns a schema-validated seven-day draft that is stored separately and only written to the meal plan after the user approves each slot.",
      "Security: bcrypt password hashing, JWTs with issuer and audience, ownership checks on every protected route, rate limits on auth and AI endpoints, and Helmet headers.",
      "The same Express app runs locally and as a Vercel Function, reusing the MongoDB connection across warm requests. GitHub Actions lints, type-checks, and builds every pull request.",
    ],
    metrics: [
      { value: "28", label: "REST API endpoints" },
      { value: "4", label: "MongoDB collections" },
      { value: "2", label: "Recipe providers merged" },
    ],
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "OpenRouter",
      "Llama 3.3 70B",
      "Zod",
      "Vercel",
      "GitHub Actions",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sampratsakhare/Meal-Planner-AI-App" },
      { label: "Live demo", href: "https://cook.samprat.io" },
    ],
    image: "/projects/cook-meal-planner.webp",
    imageFocus: "left center",
  },
];

export const processSteps = [
  {
    title: "Ingest",
    body: "Pull from APIs, files, and event streams into cloud storage with explicit schemas and idempotent loads, so a retry is never a duplicate.",
    tools: "Python · GCS · Pub/Sub",
  },
  {
    title: "Model",
    body: "Shape raw data into staging and mart layers in SQL, with normalized schemas and quality checks at every hop.",
    tools: "SQL · BigQuery · PostgreSQL",
  },
  {
    title: "Analyze",
    body: "Explore, test, and model. Every claim is measured against an honest baseline and evaluated without leakage.",
    tools: "Pandas · Scikit-learn · LightGBM",
  },
  {
    title: "Ship",
    body: "Deliver dashboards and apps people actually open, containerized, CI-tested, and reproducible with Terraform.",
    tools: "Power BI · Tableau · Streamlit · Docker",
  },
];

export const experience = [
  {
    role: "Supplemental Instruction Leader, Data Analysis",
    org: "California State University, Los Angeles",
    place: "Los Angeles, CA",
    period: "Aug 2025 – May 2026",
    points: [
      "Led weekly sessions for 120+ students in Python, SQL, and data analysis through hands-on problem-solving.",
      "Mentored students through 15+ Power BI projects, covering dashboard design, data modeling, and KPI selection.",
      "Partnered with faculty to design analytics assignments on 100,000+ record datasets and introduced AI-assisted development workflows.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Tripotripy",
    place: "Pune, India",
    period: "Jul 2023 – Jun 2024",
    points: [
      "Analyzed 50,000+ user-behavior and web-performance records in SQL and Python to surface marketing trends and performance drivers.",
      "Built Power BI dashboards tracking marketing KPIs and customer acquisition across 3 channels.",
      "Optimized SQL queries and database indexes, cutting data retrieval time by 20%.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "VowTech",
    place: "Pune, India",
    period: "Feb 2023 – Jun 2023",
    points: [
      "Designed and maintained MySQL databases supporting marketing and operational reporting.",
      "Built ETL workflows to clean, transform, and validate campaign data for downstream dashboards.",
      "Developed Power BI dashboards monitoring engagement, campaign performance, and operational KPIs.",
    ],
  },
];

export const education = [
  {
    degree: "M.S. in Computer Science",
    school: "California State University, Los Angeles",
    period: "2024 – 2026",
    detail: "GPA 3.914",
  },
];

export const tools = [
  {
    group: "Languages & Analysis",
    items: ["Python", "SQL", "R", "Pandas", "NumPy", "Scikit-learn", "Statistical Analysis", "EDA"],
  },
  {
    group: "BI & Visualization",
    items: ["Power BI", "Tableau", "Excel · Power Query", "Streamlit", "KPI Dashboards"],
  },
  {
    group: "Data & Cloud",
    items: ["PostgreSQL", "MySQL", "BigQuery", "GCS", "Pub/Sub", "Cloud Run", "ETL / ELT"],
  },
  {
    group: "ML & Engineering",
    items: [
      "LightGBM",
      "TensorFlow · Keras",
      "FastAPI",
      "Feature Engineering",
      "Model Evaluation",
      "Docker",
      "Terraform",
      "Git",
      "GitHub Actions",
      "Jupyter",
      "Generative AI / LLMs",
    ],
  },
];

export const faq: { q: string; a: string; placeholder?: boolean }[] = [
  {
    q: "Are you authorized to work in the US?",
    // PLACEHOLDER: replace with your exact status, e.g.
    // "Yes. I'm on F-1 STEM OPT, authorized to work through 20XX, and will need H-1B sponsorship later."
    a: "[Add your work-authorization status here, e.g. F-1 STEM OPT dates and whether you'll need sponsorship later.]",
    placeholder: true,
  },
  {
    q: "When can you start?",
    // PLACEHOLDER: confirm this is accurate, then remove `placeholder`.
    a: "Right away. I completed my M.S. in Computer Science in May 2026 and I'm available for full-time roles now.",
    placeholder: true,
  },
  {
    q: "Remote, hybrid, or on-site?",
    a: "All three. I'm based in Los Angeles, happy to work remote or hybrid, and open to relocating anywhere in the US for the right team.",
  },
  {
    q: "Which roles are you targeting?",
    a: "Data Analyst and Data Engineer roles first. I'm also excited about Analytics Engineering and Data Science positions, anywhere I can own data from ingestion to insight.",
  },
  {
    q: "What would your first 90 days look like?",
    a: "Learn the data and the people who use it, ship a small high-value fix early (a broken metric, a slow query, a missing dashboard), then take ownership of a pipeline or reporting area end to end.",
  },
];

export const marquee = [
  "Python",
  "SQL",
  "BigQuery",
  "Pub/Sub",
  "Cloud Run",
  "PostgreSQL",
  "Power BI",
  "Tableau",
  "LightGBM",
  "Docker",
  "Terraform",
  "Pandas",
];
