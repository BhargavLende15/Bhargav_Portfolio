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
    title: "AI Website Intelligence",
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
    slug: "sample-study",
    title: "Sample Data Study",
    summary:
      "Placeholder project for the portfolio layout. Use this slot for a data or machine-learning exercise you completed.",
    highlights: [
      "Replace with the dataset or question.",
      "Replace with the method you used.",
      "Replace with what you would do differently.",
    ],
    stack: ["Python", "Pandas", "scikit-learn"],
    image: "/images/projects/project-03.svg",
    imageAlt: "Abstract placeholder graphic for the sample data study.",
  },
  {
    slug: "sample-interface",
    title: "Sample Interface",
    summary:
      "Placeholder project for the portfolio layout. Point this card at an interface you designed and shipped.",
    highlights: [
      "Replace with the interaction you refined.",
      "Replace with the stack behind the interface.",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/images/projects/project-04.svg",
    imageAlt: "Abstract placeholder graphic for the sample interface project.",
    demo: "https://example.com",
  },
  {
    slug: "AMSS",
    title: "Sample Interface",
    summary:
      "Placeholder project for the portfolio layout. Point this card at an interface you designed and shipped.",
    highlights: [
      "Replace with the interaction you refined.",
      "Replace with the stack behind the interface.",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/images/projects/project-04.svg",
    imageAlt: "Abstract placeholder graphic for the sample interface project.",
    demo: "https://example.com",
  },
];
