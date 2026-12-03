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
};

export const volunteering: VolunteeringEntry[] = [
  {
    organization: "Campus Technical Club",
    position: "Student volunteer",
    duration: "2024 — Present",
    description:
      "Placeholder role. Replace this with the organization, what you were responsible for, and why it mattered.",
    contributions: [
      "Replace with a recurring responsibility.",
      "Replace with an event, system, or group you supported.",
    ],
  },
  {
    organization: "Community Workshop Series",
    position: "Session facilitator",
    duration: "2023 — 2024",
    description:
      "Placeholder role. Replace this with a short description of the people you worked with.",
    contributions: [
      "Replace with a session or resource you helped run.",
      "Replace with a collaboration worth naming.",
    ],
  },
  {
    organization: "Department Student Body",
    position: "Coordinator",
    duration: "2023",
    description:
      "Placeholder role. Replace this with the scope of the position and the time you held it.",
    contributions: [
      "Replace with a coordination task.",
      "Replace with an outcome you can describe plainly.",
    ],
  },
];
