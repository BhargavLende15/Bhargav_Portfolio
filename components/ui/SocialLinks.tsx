"use client";

import { personal, type SocialLink } from "@/data/personal";
import { motion, useReducedMotion } from "framer-motion";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .26.18.59.69.48A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
      <path d="M6.5 9H3.7v11.2h2.8V9ZM5.1 3.8A1.7 1.7 0 1 0 5.12 7.2 1.7 1.7 0 0 0 5.1 3.8ZM20.3 13.4c0-3.1-1.66-4.54-3.87-4.54-1.78 0-2.58.98-3.03 1.67V9H10.6c.04.86 0 11.2 0 11.2h2.8v-6.25c0-.33.02-.67.12-.91.27-.67.88-1.36 1.9-1.36 1.34 0 1.88 1.02 1.88 2.52v6h2.8v-6.8Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

const icons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
} as const;

type SocialLinksProps = {
  links?: SocialLink[];
  orientation?: "row" | "column";
};

export function SocialLinks({ links = personal.socials, orientation = "row" }: SocialLinksProps) {
  const reduce = useReducedMotion();

  return (
    <ul className={`flex items-center gap-2 ${orientation === "column" ? "flex-col" : ""}`}>
      {links.map((link) => {
        const Icon = icons[link.label];

        return (
          <li key={link.label}>
            <motion.a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              className="flex h-11 w-11 items-center justify-center border border-line text-secondary transition-colors hover:border-accent hover:text-accent"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <Icon />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}
