"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollingElement = document.scrollingElement ?? document.documentElement;
      const max = scrollingElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : scrollingElement.scrollTop / max);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-50 h-px w-full origin-left bg-accent"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}
