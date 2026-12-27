/**
 * Sample projects for the carousel layout only.
 * These are not completed personal projects and must not be presented as such.
 * Add, edit, or remove entries here — components read this file directly.
 */

export type Project = {
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "AMS",
    title: "Attendance Mgmt. System",
    summary:
      "A Spring Boot-based attendance system with an automated CI/CD pipeline, deploying containerized applications across multiple AWS EC2 instances.",
    highlights: [
      "Automated testing and build pipelines using Jenkins.",
      "Dockerized deployment with Amazon ECR and AWS EC2.",
      "Rolling updates with health checks and load balancing.",
    ],
    stack: ["Spring Boot", "Jenkins", "Docker", "AWS"],
    image: "/images/projects/project-03.png",
    imageAlt: "Abstract placeholder graphic for the sample data study.",
    github: "https://github.com/BhargavLende15/attendance-mgmt-sys.git",
  },
  {
    slug: "ClaimWise",
    title: "AI-Assisted Insurance Claims",
    summary:
      "A full-stack insurance claims platform that streamlines document processing, policy validation, fraud-risk assessment, and AI-assisted claim investigation.",
    highlights: [
      "Built an automated policy validation and payout estimation engine.",
      "Integrated document extraction, OCR, and Ollama-powered RAG investigation.",
      "Implemented JWT authentication, role-based access, and audit tracking.",
    ],
    stack: ["Spring Boot", "React", "PostgreSQL", "Ollama",  "Docker"],
    image: "/images/projects/project-06.png",
    imageAlt: "Abstract placeholder graphic for the sample data study.",
    github: "https://github.com/BhargavLende15/ClaimWise.git",
  },
  {
    slug: "RIS",
    title: "Revenue Intelligence Suite",
    summary:
      "Built a revenue analytics platform that brings together business data to track performance, spot revenue leakage and forecast trends using machine learning.",
    highlights: [
      "Analyzed 10 interconnected datasets to identify revenue leakage.",
      "Implemented Linear Regression, Random Forest, K-Means and Isolation Forest models.",
      "Added SHAP explanations and an interactive analytics dashboard.",
    ],
    stack: ["Python", "SQL", "Dash & Plotly"],
    image: "/images/projects/project-01.svg",
    imageAlt: "Abstract placeholder graphic for the sample analytics project.",
    github: "https://github.com/BhargavLende15/Revenue-Intelligence-Suite-RIS-.git",
    demo: "https://revenue-intelligence-suite-ris.onrender.com/",
  },
  {
    slug: "Webintel",
    title: "AI powered Website Intell.",
    summary:
      "WebIntel is an AI-powered website assessment platform that evaluates digital readiness through intelligent scoring, visual analytics, and actionable insights.",
    highlights: [
      "Developed a custom website crawler and analysis engine.",
      "Evaluates seven parameters: Performance, SEO, Accessibility, Security, AI Readiness, Content Quality, and Mobile Experience.",
      "Implemented weighted scoring, automated recommendations, interactive dashboards, and a Gemini-powered AI assistant.",
    ],
    stack: ["React", "FastAPI", "PostgreSQL"],
    image: "/images/projects/project-02.svg",
    imageAlt: "Abstract placeholder graphic for the sample API project.",
    github: "https://github.com/BhargavLende15/WebIntel.git",
    demo: "https://webintel-e5e8.onrender.com/",
  },
  {
    slug: "DAP",
    title: "Deforestation Analysis Project",
    summary:
      "An interactive geospatial analytics platform that analyzes historical forest-loss patterns across the Indian Subcontinent, visualizes deforestation hotspots, and forecasts future trends using machine learning.",
    highlights: [
      "Analyze forest-loss patterns across 6 countries.",
      "Visualize geographical hotspots and historical trends.",
      "Forecast future forest loss using Linear Regression.",
    ],
    stack: ["Python", "Scikit-learn", "Streamlit", "Plotly"],
    image: "/images/projects/project-04.png",
    imageAlt: "Abstract placeholder graphic for the sample interface project.",
    github: "https://github.com/BhargavLende15/Deforestation_analysis.git",
    demo: "https://bhargavlende15-deforestation-analysis-appapp-mnl1gu.streamlit.app/",
  },
  {
    slug: "Learnova",
    title: "AI based Roadmap Generator",
    summary:
      "An AI-powered adaptive learning platform that assesses skills, identifies knowledge gaps, and generates personalized learning roadmaps based on career goals.",
    highlights: [
      "Adaptive skill assessments with dynamic difficulty levels and proficiency scoring..",
      "Personalized three-phase roadmaps with performance-based adjustments.",
      "Progress tracking, skill mapping, gamification, and an AI-powered learning assistant.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "SQLAlchemy", "OpenAI API"],
    image: "/images/projects/project-05.png",
    imageAlt: "Abstract placeholder graphic for the sample interface project.",
    github: "https://github.com/BhargavLende15/learnova_frontend.git",
  },
];
