// Central content store — edit here to update copy across the whole site.

export const profile = {
  name: "Alvin Ndungu",
  tagline: "Software Engineer · Backend, Full-Stack & ML Research",
  location: "Nairobi, Kenya",
  phone: "+254 799 328 483",
  email: "alvinndunguk@gmail.com",
  linkedin: "https://linkedin.com/in/alvinndunguk",
  github: "https://github.com/alvnka",
  availability: "Available for new challenges",
  heroTitlePrimary: "Software Engineer",
  heroTitleSecondary: "Backend, Full-Stack & ML Research",
  heroSubtitle:
    "Engineering high velocity digital solutions with a focus on scalable backend architectures and cutting edge machine learning integration. Transforming complex technical specifications and challenges into elegant, production ready software.",
  summary:
    "I am a results-driven Software Engineer with 3+ years of experience across the full stack — from scalable backend systems and RESTful APIs to polished mobile, web, and desktop interfaces. I have built and maintained software across healthcare, finance and logistics contexts, integrating AI and other complex capabilities where they create real product value. I am skilled at owning the full product lifecycle from architecture through deployment.",
  philosophy:
    " I am a results oriented Software Engineer with over 3 years of experience delivering robust full stack applications. I specialise in translating domain requirements into dependable software, with proven ability across unfamiliar industries, scalable infrastructure and applied AI.",
};

export const stats = [
  { value: "3+", label: "Years Experience", caption: "Building scalable software products across mobile, web and backend platforms." },
  { value: "18K+", label: "App Downloads", caption: "Combined downloads across mobile applications on Google Play and the App Store." },
  { value: "ML", label: "Deep Research", caption: "Applied model training, data curation and computational research." },
];

export const skillGroups = [
  {
    title: "Backend Architecture",
    icon: "storage",
    skills: ["Python (Django)", "Node.js", "MongoDB", "Systems Design", "REST APIs"],
  },
  {
    title: "Full-Stack Interface",
    icon: "devices",
    skills: ["React", "React Native", "TypeScript", "Tauri (Rust)", "Firebase"],
  },
  {
    title: "ML & Research",
    icon: "psychology",
    skills: ["Model Training", "Data Curation", "scikit-learn", "TensorFlow/Keras", "Biosimulation"],
    featured: ["Model Training", "TensorFlow/Keras"],
  },
];

export const techStack = {
  development: [
    "Python",
    "TypeScript",
    "JavaScript",
    "Rust",
    "Node.js",
    "React",
    "React Native",
    "Django",
  ],
  hosting: [
    "AWS",
    "Google Cloud",
    "Nginx",
    "Gunicorn",
    "pm2",
  ],
  databases: [
    "MongoDB",
    "PostgreSQL",
    "Firebase Realtime DB",
    "Cloud Firestore",
  ],
  storage: [
    "Amazon S3",
    "Google Cloud Storage",
    "Firebase Storage",
  ],
  payments: [
    "Stripe",
    "Google Pay",
    "Apple Pay",
    "M-Pesa",
  ],
};

export const experience = [
  {
    role: "Freelance Software Engineer",
    company: "Independent Contract Engagements",
    period: "August 2026 — Present",
    summary: "Automation, systems auditing, maintenance and feature delivery",
    bullets: [
      "Engaged on contract to deliver workflow automation and improve operational efficiency across existing systems.",
      "Conducted system audits to identify technical, architectural and maintenance concerns.",
      "Performed debugging and maintenance across production applications.",
      "Delivered new features and enhancements within established codebases.",
      "Worked across both modern applications and legacy systems, preserving existing behavior while introducing improvements.",
    ],
    tags: ["Automation", "System Audits", "Maintenance", "Debugging", "Legacy Systems"],
  },
  {
    role: "Software Engineer & Product Manager",
    company: "iZola Limited",
    period: "August 2023 — August 2026",
    summary: "Mobile and web product engineering across backend systems, AI features and service delivery",
    bullets: [
      "Led end-to-end development of a React Native + Django/Node.js product platform, scaling it to over 18,000 downloads across Google Play and the App Store.",
      "Architected and maintained RESTful backend services, integrating Stripe and RevenueCat for complex subscription and paywall logic.",
      "Deployed and managed production infrastructure on AWS EC2 and GCP Compute Engine using Nginx, Gunicorn, and pm2 to achieve consistent uptime.",
      "Integrated generative AI features including an AI chat assistant directly into the platform, improving user engagement metrics.",
      "Defined and tracked critical KPIs across the product lifecycle, using data-driven insights to guide feature prioritisation and release planning.",
      "Conducted peer code reviews, enforced best practices, and maintained high code quality standards across the engineering team.",
    ],
    tags: ["React Native", "Django", "Node.js", "AWS", "GCP", "Stripe"],
  },
  {
    role: "ML Research Engineer",
    company: "Vitafluence AI",
    period: "September 2024 — April 2025",
    summary: "Secondment to the core research team; contributed to applied AI, data and computational research",
    bullets: [
      "Sourced, cleaned, and curated datasets for training and evaluating machine learning models in a healthcare AI context.",
      "Trained and iterated on ML models, managing experiment tracking and performance evaluation.",
      "Set up and maintained biosimulation tools as part of the research infrastructure, supporting computational experiments.",
      "Conducted applied research into AI regulatory compliance and healthcare AI systems, directly informed by EU AI Act requirements.",
      "Collaborated with the research team to document findings and translate research outputs into actionable engineering recommendations.",
    ],
    tags: ["Model Training", "Data Curation", "Biosimulation", "EU AI Act"],
  },
];

export const allProjects = [
  {
    number: "01",
    title: "Xaidi",
    category: "Mobile Application · Backend Engineering · AI Integration",
    description:
      "A digital wellbeing companion designed to support caregivers and families of neurodivergent individuals, particularly those supporting children with autism spectrum disorder (ASD) and ADHD.",
    overview:
      "Xaidi brings together resources, tools and intelligent assistance to help caregivers navigate their caregiving journey and access relevant information.",
    highlightsLabel: "What it does",
    highlights: [
      "Provides an AI-powered conversational assistant for relevant information and guidance.",
      "Uses retrieval-augmented generation (RAG) for context-aware responses from curated sources.",
      "Helps users organise activities, tasks and schedules.",
      "Supports natural-language interactions for creating and managing tasks and calendar events.",
      "Provides reporting assistance and other tools for caregiving workflows.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I was involved in taking the platform from development through production, contributing across application architecture, mobile development, backend engineering, infrastructure and product delivery.",
    contributionHighlights: [
      "Developing and maintaining the mobile application.",
      "Building and integrating backend APIs and services.",
      "Implementing AI-powered assistants and retrieval workflows.",
      "Integrating payment services and subscription management.",
      "Working on authentication, cloud infrastructure and application monitoring.",
      "Managing application builds, deployment and release processes.",
      "Contributing to technical architecture and product decisions.",
    ],
    impactLabel: "Impact",
    impact:
      "The application reached over 18,000 downloads across Android and iOS, demonstrating delivery beyond development and into actual user adoption.",
    tags: [
      "React Native",
      "TypeScript",
      "Python",
      "Django",
      "Node.js",
      "MongoDB",
      "Firebase",
      "AWS",
      "Google Cloud",
      "ChromaDB",
      "Stripe",
      "RevenueCat",
    ],
  },
  {
    number: "02",
    title: "iZola",
    category: "Product Engineering · Mobile · Backend · Service Integrations",
    description:
      "A digital platform designed to make therapy services more accessible to families of neurodivergent children.",
    overview:
      "It supports therapy through virtual sessions, home-based services and in-person therapy centres, enabling interactions between clients, therapists, administrators and service providers.",
    highlightsLabel: "What it does",
    highlights: [
      "Supports access to therapy services.",
      "Facilitates the management of clients and therapy-related activities.",
      "Provides operational tools for therapists and administrators.",
      "Supports branch-level and service-level management.",
      "Provides administrative visibility into reporting and financial operations.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I contributed to engineering and development across application functionality, backend services, integrations and operational tools.",
    contributionHighlights: [
      "Built application features and developed APIs.",
      "Implemented integrations and supported platform infrastructure.",
    ],
    impactLabel: undefined,
    impact: undefined,
    tags: [
      "React Native",
      "React",
      "Python",
      "Django",
      "Node.js",
      "MongoDB",
      "Firebase",
      "AWS",
      "Google Cloud",
    ],
  },
  {
    number: "03",
    title: "Nauli",
    category: "Product Development · Web Application · Financial Workflows",
    description:
      "A transport revenue management system designed for matatu SACCOs.",
    overview:
      "Nauli improves visibility and accountability across vehicle revenue, owner and staff management, and fleet financial activity through structured relationships between SACCOs, owners, drivers and conductors.",
    highlightsLabel: "What it does",
    highlights: [
      "Enables SACCO administrators to onboard vehicle owners and staff.",
      "Allows owners to manage multiple vehicles under a SACCO.",
      "Provides SACCO-wide visibility into revenue collected across vehicles.",
      "Gives vehicle owners access to revenue information for their vehicles.",
      "Supports fare collection through SACCO-managed M-Pesa payment channels.",
      "Implements configurable revenue thresholds for operating expenses.",
      "Introduces approval workflows for payments to drivers and conductors.",
      "Provides transaction records and financial reporting.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I co-developed Nauli, working on frontend architecture, application workflows, authentication and overall system design.",
    contributionHighlights: [
      "Translates real-world transport operations into structured application functionality.",
      "Designs permissions, financial records and interactions across different user roles.",
    ],
    impactLabel: "The problem it addresses",
    impact:
      "SACCOs need better visibility and accountability around vehicle revenue. Nauli centralises processes that owners can currently only monitor through manual reporting.",
    tags: [
      "React",
      "TypeScript",
      "Material UI",
      "Firebase",
      "PostgreSQL",
      "Progressive Web Apps",
    ],
  },
  {
    number: "04",
    title: "ReturnTrip",
    category: "Backend Engineering · System Architecture · Logistics",
    description:
      "A marketplace for unused transport capacity on return journeys.",
    overview:
      "ReturnTrip connects businesses and individuals who need to transport cargo with transport providers who have available capacity after deliveries.",
    highlightsLabel: "What it does",
    highlights: [
      "Allows providers to publish available vehicle capacity.",
      "Enables customers to submit cargo transportation requests.",
      "Supports organisation and membership management.",
      "Provides role-based permissions for platform users.",
      "Allows customers to specify cargo requirements and budgets.",
      "Supports availability and vehicle management.",
      "Facilitates matching cargo requests with available transport capacity.",
      "Provides structured transport briefs when requests are accepted.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I am responsible for the technical design and development, with particular focus on backend architecture, data modelling, authentication, authorisation and API development.",
    contributionHighlights: [
      "Designs clear separation between organisations, users, permissions, vehicles, availability and cargo requests.",
    ],
    impactLabel: "The problem it addresses",
    impact:
      "Transport providers lose potential revenue when vehicles return without cargo, while customers struggle to find affordable transport for smaller or unconventional cargo requirements.",
    tags: [
      "Go",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Firebase Authentication",
    ],
  },
];

export const projects = [
  "Nauli",
  "ReturnTrip",
  "Xaidi",
  "iZola",
].map((title, index) => {
  const project = allProjects.find((item) => item.title === title);

  if (!project) {
    throw new Error(`Missing project data for ${title}`);
  }

  return {
    ...project,
    number: String(index + 1).padStart(2, "0"),
  };
});

export const certifications = [
  {
    title: "EU AI Act Essentials",
    issuer: "KI-Campus (Stifterverband)",
    date: "April 2025",
    description:
      "Covers EU AI Act fundamentals, risk classification, stakeholder obligations, implementation timelines, and practical compliance scenarios.",
  },
  {
    title: "ICDL Certificate",
    issuer: "Daystar University",
    date: "August 2019",
    description:
      "Covered Microsoft Office suite, desktop publishing principles, and introductory .NET development for desktop applications.",
  },
];

export const education = [
  {
    period: "Sep 2019 — Dec 2023",
    title: "B.Sc. Computer Science",
    institution: "Kabarak University",
    description: "Second Class",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
