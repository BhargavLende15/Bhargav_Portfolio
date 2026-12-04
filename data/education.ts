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
    period: "2023 — present",
    institution: "Shri Ramdeobaba College of Engineering & Management, Nagpur",
    degree: "B.Tech",
    stream: "Data Science",
    description:
      "Pursuing Bachelor of Technology (B.Tech) in Computer Science and Engineering – Data Science,\nHonours in Web Development.",
  },
  {
    period: "2021 — 2023",
    institution: "School of Scholars, Wanadongri",
    degree: "Higher Secondary",
    stream: "Science",
    description:
      "",
  },
  {
    period: "Until 2021",
    institution: "Bhavans, Shrikrishna Nagar",
    degree: "Secondary School",
    stream: "General curriculum",
    description:
      "",
  },
];
