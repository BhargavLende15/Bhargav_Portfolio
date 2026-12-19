/**
 * Placeholder volunteering entries.
 * Replace each object with an organization you have actually worked with.
 */

export type VolunteeringEntry = {
  organization: string;
  position: string;
  duration: string;
  description: string;
  contributions: string[];
  github?: string;
  demo?: string;
  certificate?: string;
};

export const volunteering: VolunteeringEntry[] = [
  {
    organization: "Carrier x Infocepts | Orange Promptathon 2026",
    position: "1st Runner-Up",
    duration: "May 2026",
    description:
      "Developed an AI-powered HVAC optimization solution using machine learning and 3D simulation to improve energy efficiency and reduce energy costs by a projected 30%.",
    contributions: [
    ],
    github: "https://github.com/BhargavLende15/comfort-intelligence.git",
    demo: "https://comfort-os-frontend.onrender.com/",
  },
  {
    organization: "IIT Kharagpur | NPTEL",
    position: "Data Structure and Algorithms using Java",
    duration: "Jul - Oct 2024",
    description:
      "Applied data structures, algorithm design, and Java programming concepts through weekly assignments and a proctored examination, earning an Elite grade with 71%.",
    contributions: [
    ],
    certificate: "https://drive.google.com/file/d/1n1Z2J_Vfmc1wIZAzuh3wiB9NpNtiNpRp/view",
  },
  {
    organization: "REEF",
    position: "Resource Head",
    duration: "2024 - Present",
    description:
      "Shri Ramdeobaba Engineers for Environment Forum aka REEF",
    contributions: [
      "Led team coordination and task delegation.",
      "Managed event photography and documentation.",
      "Coordinated resources, logistics, and team activities.",
    ],
  },
  {
    organization: "DASCA",
    position: "Photography Co-Head",
    duration: "2025",
    description:
      "Data Science Association, RBU",
    contributions: [
      "Managed event photography and visual documentation.",
      "Coordinated with teams to ensure event coverage and timely content delivery.",
      "Led photography team coordination and task allocation.",
    ],
  },
];
