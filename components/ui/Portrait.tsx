
"use client";

import { personal } from "@/data/personal";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export function Portrait() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative w-[87%] aspect-[4/5] overflow-hidden border border-line bg-card shadow-[0_0_0_1px_rgba(197,243,107,0.04),0_30px_80px_rgba(197,243,107,0.05)]"
      whileHover={reduce ? undefined : "hover"}
      initial="rest"
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.045 },
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image
          src={personal.profileImage}
          alt={personal.profileAlt}
          fill
          priority
          unoptimized
          sizes="(max-width: 1023px) 240px, (max-width: 1279px) 280px, 300px"
          className="object-cover object-center"
        />
      </motion.div>

      <span className="pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-accent" />

      <span className="pointer-events-none absolute right-2 bottom-2 z-10 h-3 w-3 border-r border-b border-accent" />
    </motion.div>
  );
}
