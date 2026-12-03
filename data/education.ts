/**
 * School, junior college, and university placeholders.
 * Edit this array to change the timeline. Order is newest first.
 */

export type EducationEntry = {
  period: string;
  institution: string;
  degree: string;
  stream: string;
  description: string;
};

export const education: EducationEntry[] = [
  {
    period: "2022 — 2026",
    institution: "Your University",
    degree: "Bachelor of Engineering",
    stream: "Computer Science and Engineering",
    description:
      "Replace this with a short note about your degree, coursework, or academic focus. This is placeholder copy.",
  },
  {
    period: "2020 — 2022",
    institution: "Your Junior College",
    degree: "Higher Secondary",
    stream: "Science",
    description:
      "Replace this with a short note about your junior college. This is placeholder copy.",
  },
  {
    period: "Until 2020",
    institution: "Your School",
    degree: "Secondary School",
    stream: "General curriculum",
    description:
      "Replace this with a short note about your school. This is placeholder copy.",
  },
];
