/**
 * Replace every placeholder in this file with your own information.
 * Components read from here — do not hardcode personal details in the UI.
 */

export type TextRun = {
  text: string;
  accent?: boolean;
};

export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Instagram";
  href: string;
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "volunteering", label: "Volunteering" },
  { id: "contact", label: "Contact" },
] as const;

export const personal = {
  name: "Bhargav Lende",
  initials: "Bhrgv",
  role: "Final-year Computer Science Student",
  tagline: "Trying to gain a little more experience with every build.",
  location: "Nagpur, India",
  availability: "Open to internships and graduate roles",
  email: "bhargavlende11@gmail.com",
  greeting: "Hey there, I'm",
  intro:
    "I'm into data analysis, uncovering insights through dashboards, continuously exploring AI, and building things for the web.",
  resumePath: "/resume/resume.pdf",
  resumeLabel: "Resume",
  profileImage: "/images/profile.svg",
  profileAlt: "Placeholder profile photograph. Replace public/images/profile.svg with your photo.",
  socials: [
    { label: "GitHub", href: "https://github.com/BhargavLende15" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bhargav-lende-4b0232325/" },
    { label: "Instagram", href: "https://www.instagram.com/bhrgv.04?gwpx=MXdqMXgzMzF0cGVtaA==" },
  ] satisfies SocialLink[],
  roles: [
    "Software Developer",
    "Data Science Enthusiast",
    "Full Stack Developer",
    "Problem Solver",
  ],
  about: [
    [
      { text: "I am a final-year " },
      { text: "Computer Science and Engineering", accent: true },
      {
        text: " student. Replace this paragraph with where you study and the kind of software you enjoy building.",
      },
    ],
    [
      { text: "I spend my time between " },
      { text: "software engineering", accent: true },
      { text: " and " },
      { text: "data science", accent: true },
      {
        text: ". Replace this with the subjects, tools, and questions you actually care about.",
      },
    ],
    [
      { text: "I want a first role where I can write " },
      { text: "careful code", accent: true },
      {
        text: ", learn from a team, and contribute to products that still make sense after launch. Replace this with your own career goals.",
      },
    ],
  ] satisfies TextRun[][],
  seo: {
    title: "Your Name — Computer Science Student",
    description:
      "Portfolio of Your Name, a final-year computer science engineering student. Replace this description before you publish the site.",
  },
};
