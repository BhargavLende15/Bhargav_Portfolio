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
    slug: "sample-analytics",
    title: "Sample Analytics Board",
    summary:
      "Placeholder project for the portfolio layout. Replace this card with work you have actually built.",
    highlights: [
      "Replace with a real constraint you solved.",
      "Replace with a technical choice you made.",
      "Replace with who the project served.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    image: "/images/projects/project-01.svg",
    imageAlt: "Abstract placeholder graphic for the sample analytics project.",
    github: "https://github.com/your-username",
    demo: "https://example.com",
  },
  {
    slug: "sample-api",
    title: "Sample Service API",
    summary:
      "Placeholder project for the portfolio layout. Swap in a repository you maintain before publishing.",
    highlights: [
      "Replace with an interface you designed.",
      "Replace with a reliability detail worth mentioning.",
    ],
    stack: ["Node.js", "REST", "Redis"],
    image: "/images/projects/project-02.svg",
    imageAlt: "Abstract placeholder graphic for the sample API project.",
    github: "https://github.com/your-username",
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
];
