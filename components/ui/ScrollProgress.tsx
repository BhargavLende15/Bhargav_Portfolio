"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [frame, setFrame] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const scroller = document.getElementById("content-scroll");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      const desktop = desktopQuery.matches;

      if (desktop && scroller) {
        const max = scroller.scrollHeight - scroller.clientHeight;
        const rect = scroller.getBoundingClientRect();
        setProgress(max <= 0 ? 0 : scroller.scrollTop / max);
        setFrame({ left: rect.left, width: rect.width });
        return;
      }

      const scrollingElement = document.scrollingElement ?? document.documentElement;
      const max = scrollingElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : scrollingElement.scrollTop / max);
      setFrame({ left: 0, width: window.innerWidth });
    };

    update();
    scroller?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    desktopQuery.addEventListener("change", update);

    return () => {
      scroller?.removeEventListener("scroll", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      desktopQuery.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 z-50 h-px bg-accent origin-left"
      style={{
        left: frame.left,
        width: frame.width,
        transform: `scaleX(${progress})`,
      }}
      aria-hidden="true"
    />
  );
}
