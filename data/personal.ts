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
  { id: "volunteering", label: "Highlights" },
  { id: "contact", label: "Contact" },
] as const;

export const personal = {
  name: "Bhargav Lende.",
  initials: "Bhrgv",
  role: "Final-year Data Science Student",
  tagline: "Trying to gain a little more experience with every build.",
  location: "Nagpur, India",
  availability: "Open to internships and graduate roles",
  email: "bhargavlende11@gmail.com",
  greeting: "Hey there, I'm",
  intro:
    "I'm into exploring data, uncovering trends, turning insights into dashboards, discovering what AI can do, and building things for the web.",
  resumePath: "/resume/resume.pdf",
  resumeLabel: "Resume",
  profileImage: "/images/profile.png",
  profileAlt: "Placeholder profile photograph. Replace public/images/profile.svg with your photo.",
  socials: [
    { label: "GitHub", href: "https://github.com/BhargavLende15" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bhargav-lende-4b0232325/" },
    { label: "Instagram", href: "https://www.instagram.com/bhrgv.04?gwpx=MXdqMXgzMzF0cGVtaA==" },
  ] satisfies SocialLink[],
  roles: [
    "Data Analysis",
    "Artificial Intelligence",
    "Web Development",
  ],
  about: [
    [
      { text: "Curiosity has a way of turning random thoughts into actual projects. I find myself wondering" },
      { text: " how technology could make things better", accent: true },
      {
        text: "? Some of these ideas stay as thoughts, while others turn into experiments.",
      },
    ],
    [
      { text: "Most of my work revolves around data analytics, along the way I also enjoy exploring AI, working with cloud technologies, and bringing everything together through web development, because apparently sticking to just one thing was never really my style." },
      { text: " Python", accent: true },
      { text: ", " },
      { text: " SQL", accent: true },
      { text: " and " },
      { text: " Java", accent: true },
      { text: " are some of the languages I spend most of my time with." },
    ],
    [
      { text: "I'm still exploring, learning, building, breaking things, and occasionally wondering why the code worked yesterday but refuses to work today. The goal is simple: keep " },
      { text: "getting better", accent: true },
      { text: ", work on" },
      { text: " interesting problems", accent: true },
      { text: ", learn from" },
      { text: " good people", accent: true },
      { text: ", and turn more of those "},
      { text: "random ideas into something useful", accent: true },
      { text: ". "},
    ],
  ] satisfies TextRun[][],
  footer: {
    name: "Bhargav Lende",
    credit: "Designed & developed with curiosity.",
  },
  seo: {
    title: "Bhargav Lende",
    description:
      "Portfolio of Bhargav Lende, a final-year Data science engineering student.",
  },
};
