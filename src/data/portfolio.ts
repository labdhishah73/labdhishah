export interface Project {
  id: string;
  index: string;
  title: string;
  domain: "CV & Spatial" | "Climate ML" | "Full-Stack" | "DSA & Web";
  year: string;
  tagline: string;
  description: string;
  architecture: string[];
  stack: string[];
  metrics: string;
  accent: string;
  repoUrl: string;
}

export interface TimelineEntry {
  year: "2025" | "2026";
  period: string;
  title: string;
  org: string;
  summary: string;
  metric: string;
  tags: string[];
}

export const PROFILE = {
  brand: "Labdhi®",
  footerBrand: "Labdhi©",
  name: "Labdhi Shah",
  shortName: "Labdhi",
  roleBadge: "MIT-WPU · AI & Data Science",
  targetRoles: ["Full-Stack", "AI", "ML", "DL"],
  rotatingRoles: [
    "Full-Stack Engineer",
    "Applied ML Builder",
    "Computer Vision & DL",
    "Systems & Data Explorer",
  ],
  location: "Pune, India",
  timezone: "Asia/Kolkata",
  availability: "Open to Internships (Full-Stack · AI · ML · DL)",
  email: "Labdhi.gautam.shah@gmail.com",
  heroBio:
    "Second-year BTech CSE (AI & Data Science) student at MIT-WPU with a curiosity for how software works under the hood. Building systems that make sense of code and data.",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/labdhishah73",
      handle: "@labdhishah73",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/labdhi--shah",
      handle: "/in/labdhi--shah",
    },
    {
      label: "Email",
      href: "mailto:Labdhi.gautam.shah@gmail.com",
      handle: "Labdhi.gautam.shah@gmail.com",
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "vibepune",
    index: "01",
    title: "VibePune: AI Neighbourhood Intelligence",
    domain: "CV & Spatial",
    year: "Aug 2026 - Present",
    tagline:
      "Scores and compares Pune neighbourhoods using street-level CV & urban open data.",
    description:
      "Built an AI-powered neighbourhood intelligence and relocation assistant in Streamlit. Applied SegFormer, CLIP, and YOLOv8 to Mapillary street-level imagery, fused with OpenStreetMap amenities, PMPML transit (GTFS), and WAQI air-quality data.",
    architecture: [
      "Mapillary street imagery -> SegFormer + CLIP + YOLOv8 feature extraction",
      "OpenStreetMap POIs + PMPML GTFS transit + WAQI air quality ingestion",
      "Composite scoring aggregated on Uber H3 hexagonal grids",
    ],
    stack: ["Python", "YOLOv8", "SegFormer", "CLIP", "H3", "Streamlit"],
    metrics: "Individual Project · Multi-modal H3 grid scoring",
    accent: "#B0413E",
    repoUrl: "https://github.com/labdhishah73/Vibe_Pune",
  },
  {
    id: "terrain",
    index: "02",
    title: "Terrain: Satellite Precipitation Bias Analysis",
    domain: "Climate ML",
    year: "Apr 2026 - Present",
    tagline:
      "Diagnostic & ML bias correction across the Tapi and Godavari river basins.",
    description:
      "Evaluated IMERG, CHIRPS, and ERA5-Land satellite rainfall products against ground-truth data. Led Stage 1 diagnostics (CC, RMSE, PBIAS, KGE) and contributed to a novel DPBA flood-bias metric; completed Stage 2 correction and merging.",
    architecture: [
      "Stage 1: Terrain-zone & seasonal statistical diagnostics (CC, RMSE, PBIAS, KGE, DPBA)",
      "Stage 2: Multi-model bias correction via XGBoost, Random Forest & Bayesian Model Averaging",
      "Stage 3: Ongoing basin-scale generalization",
    ],
    stack: ["Python", "XGBoost", "Random Forest", "BMA", "GeoPandas", "Pandas"],
    metrics: "Research Project · Stage 3 in progress",
    accent: "#548687",
    repoUrl: "https://github.com/labdhishah73/spp-bias-tapi-godavari",
  },
  {
    id: "intervenix",
    index: "03",
    title: "Intervenix: Loan Risk Prediction Platform",
    domain: "Full-Stack",
    year: "2026",
    tagline:
      "62-feature Random Forest risk classifier served via RBAC FastAPI & React.",
    description:
      "Contributed to a full-stack loan risk assessment platform, focusing on the ML pipeline and parts of the React frontend. Integrated a 62-feature Random Forest classifier sorting applicants into Low / Medium / High risk.",
    architecture: [
      "62-feature preprocessing & Random Forest risk classification pipeline",
      "FastAPI backend with role-based access control (RBAC)",
      "PostgreSQL persistence + React applicant & analyst dashboard",
    ],
    stack: ["Python", "Scikit-learn", "FastAPI", "React", "PostgreSQL"],
    metrics: "Team Project · 62-feature risk pipeline",
    accent: "#473335",
    repoUrl: "https://github.com/labdhishah73/prediction-of-loan-risk",
  },
  {
    id: "breadcrumb",
    index: "04",
    title: "Breadcrumb: AI Coding & DSA Tutor",
    domain: "Full-Stack",
    year: "Nov 2026 - Present",
    tagline:
      "Guides students through coding & paper-and-pen dry runs without giving away answers.",
    description:
      "Mentoring this CSI Research & Innovation project: an AI tutor designed to follow paper-and-pen work (dry runs, flowcharts) through a live camera as well as on-screen code, nudging students rather than handing over solutions.",
    architecture: [
      "Live camera paper-and-pen dry-run capture + on-screen code context",
      "Socratic hint engine that scaffolds DSA reasoning step by step",
    ],
    stack: ["Python", "Computer Vision", "AI Agents", "DSA"],
    metrics: "Mentoring (CSI R&I) · Active research build",
    accent: "#B0413E",
    repoUrl: "https://github.com/labdhishah73",
  },
  {
    id: "samay",
    index: "05",
    title: "SAMAY: Offline-First MSP Slot Architecture",
    domain: "Full-Stack",
    year: "Sep 2026 · SIH",
    tagline:
      "Smart India Hackathon 2026 system tackling farmer MSP procurement wait times.",
    description:
      "Designed in a six-person team for SIH26032 (Ministry of Consumer Affairs). Architected an offline-first slot-booking system with a 14-day budget authority-split model, Ed25519-signed tokens, and a software display board.",
    architecture: [
      "Offline-first slot reservation with Ed25519 cryptographic token verification",
      "14-day budget authority-split model + live procurement display board",
    ],
    stack: ["Offline-First", "Ed25519", "Systems Design", "SIH 2026"],
    metrics: "Team of 6 · SIH26032 Architecture",
    accent: "#548687",
    repoUrl: "https://github.com/labdhishah73",
  },
  {
    id: "algoviz",
    index: "06",
    title: "Algorithm Visualizer",
    domain: "DSA & Web",
    year: "2026",
    tagline:
      "Interactive browser visualizer for graph traversal & classic algorithms.",
    description:
      "Built an interactive JavaScript visualizer to make algorithmic state transitions tangible, letting users step through grids, obstacles, and traversal paths in real time.",
    architecture: [
      "Interactive grid state engine with real-time traversal animation",
      "Clean vanilla JS DOM rendering without heavy framework overhead",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Algorithms"],
    metrics: "Open Source · Interactive DSA tool",
    accent: "#FCAA67",
    repoUrl: "https://github.com/labdhishah73/Algorithm-Visualizer",
  },
  {
    id: "aqi",
    index: "07",
    title: "Urban AQI Trend & Health Impact Analysis",
    domain: "Climate ML",
    year: "2026",
    tagline:
      "Historical air-quality modeling, forecasting, and health impact assessment.",
    description:
      "Analyzed multi-year urban AQI datasets to model pollutant trends, forecast future air-quality trajectories, and evaluate potential public health impacts.",
    architecture: [
      "Time-series cleaning, seasonal decomposition & pollutant correlation",
      "Predictive trend modeling + health risk band assessment",
    ],
    stack: ["Python", "Jupyter", "Pandas", "Scikit-learn", "Matplotlib"],
    metrics: "Data Science · Urban environmental analytics",
    accent: "#548687",
    repoUrl: "https://github.com/labdhishah73/aqi-analysis",
  },
  {
    id: "campus-web",
    index: "08",
    title: "TEDx MIT-WPU & VishwaNova Portals",
    domain: "DSA & Web",
    year: "2026",
    tagline:
      "High-traffic event & flagship hackathon registration platforms.",
    description:
      "Developed the official TEDx MIT-WPU website with Rootkit (200+ registrations) and contributed as part of the AViNYA technical team to VishwaNova's registration portal (1,000+ teams, Rs. 2.5L+ in prizes).",
    architecture: [
      "Responsive React & JS registration flows built for launch-day traffic",
      "Technical setup, creatives, and on-ground event logistics",
    ],
    stack: ["React", "JavaScript", "HTML", "CSS"],
    metrics: "1,000+ VishwaNova teams · 200+ TEDx registrations",
    accent: "#473335",
    repoUrl: "https://github.com/labdhishah73",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2025",
    period: "2025",
    title: "Started BTech CSE (AI & Data Science)",
    org: "MIT-WPU, Pune",
    summary:
      "Began exploring how software works under the hood, building foundations in Data Structures, OOP, DBMS, and Operating Systems.",
    metric: "Year 01",
    tags: ["C", "C++", "Python"],
  },
  {
    year: "2026",
    period: "March 2026",
    title: "TEDx MIT-WPU Website & Productions",
    org: "TEDx MIT-WPU",
    summary:
      "Developed the official TEDx MIT-WPU event website with Rootkit and supported stage & technical coordination for 7 speakers.",
    metric: "200+ reg",
    tags: ["React", "HTML", "CSS"],
  },
  {
    year: "2026",
    period: "April 2026",
    title: "Terrain: Satellite Precipitation Research",
    org: "Tapi & Godavari Basins",
    summary:
      "Evaluated IMERG, CHIRPS, and ERA5-Land; led Stage 1 diagnostics (DPBA metric) and Stage 2 bias correction via XGBoost, RF & BMA.",
    metric: "Stage 03",
    tags: ["XGBoost", "BMA", "GeoPandas"],
  },
  {
    year: "2026",
    period: "Mid 2026",
    title: "CSI Technovision & AViNYA VishwaNova",
    org: "MIT-WPU Tech Teams",
    summary:
      "Organized Technovision (400+ registrations) with CSI and contributed to VishwaNova's registration portal (1,000+ teams) with AViNYA.",
    metric: "1,400+ reg",
    tags: ["Hackathons", "Web Dev"],
  },
  {
    year: "2026",
    period: "August 2026",
    title: "VibePune: AI Neighbourhood Intelligence",
    org: "Individual Build",
    summary:
      "Combined SegFormer, CLIP, and YOLOv8 on Mapillary street imagery with OpenStreetMap, GTFS transit, and WAQI on H3 hexagonal grids.",
    metric: "H3 Grid",
    tags: ["YOLOv8", "SegFormer", "CLIP"],
  },
  {
    year: "2026",
    period: "September 2026",
    title: "SAMAY: Offline-First MSP Architecture",
    org: "Smart India Hackathon 2026",
    summary:
      "Designed an offline-first MSP procurement slot-booking system with a 14-day authority-split model and Ed25519-signed tokens.",
    metric: "SIH26032",
    tags: ["Ed25519", "Offline-First", "Systems"],
  },
  {
    year: "2026",
    period: "October 2026",
    title: "Intervenix: Loan Risk Prediction",
    org: "Full-Stack ML Build",
    summary:
      "Built and integrated a 62-feature Random Forest risk classifier served via a role-based FastAPI backend, PostgreSQL, and React.",
    metric: "62 features",
    tags: ["FastAPI", "Scikit-learn", "React"],
  },
  {
    year: "2026",
    period: "October 2026",
    title: "Algorithm Visualizer & Urban AQI",
    org: "DSA & Data Science",
    summary:
      "Shipped an interactive 10-algorithm sorting & pathfinding visualizer in JS alongside historical AQI trend & health impact modeling.",
    metric: "10 Algos",
    tags: ["JavaScript", "Python", "Pandas"],
  },
  {
    year: "2026",
    period: "Nov - Dec 2026",
    title: "Breadcrumb: AI Coding & DSA Tutor",
    org: "CSI Research & Innovation",
    summary:
      "Mentoring Breadcrumb, an AI tutor that follows paper-and-pen dry runs and on-screen code to guide students through DSA without handing over answers.",
    metric: "Mentoring",
    tags: ["AI Agents", "CV", "DSA"],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "C++", "C", "SQL", "HTML / CSS"],
  },
  {
    title: "AI / ML / DL",
    items: ["YOLOv8", "SegFormer", "CLIP", "Scikit-learn", "XGBoost", "OpenCV", "NumPy", "Pandas"],
  },
  {
    title: "Full-Stack",
    items: ["FastAPI", "React", "Next.js", "Streamlit", "Tailwind CSS"],
  },
  {
    title: "Data & Infra",
    items: ["PostgreSQL", "MySQL", "Supabase", "Docker", "Git / GitHub", "Linux"],
  },
];
