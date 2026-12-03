"use client";

import { personal } from "@/data/personal";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type RoleCycleProps = {
  roles?: string[];
};

export function RoleCycle({ roles = personal.roles }: RoleCycleProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || roles.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [reduce, roles.length]);

  const current = roles[index] ?? roles[0];

  return (
    <span className="relative inline-grid align-baseline text-accent" aria-live="polite">
      {roles.map((role) => (
        <span key={role} className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {role}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: reduce ? 0 : 0.35 }}
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
