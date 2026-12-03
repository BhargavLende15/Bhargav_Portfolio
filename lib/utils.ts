export function padIndex(value: number): string {
  return String(value).padStart(2, "0");
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character] ?? character;
  });
}

export function scrollToSection(id: string): void {
  const target = document.getElementById(id);

  if (!target) {
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  const scroller = document.getElementById("content-scroll");

  if (desktop && scroller) {
    const top =
      target.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop -
      72;

    scroller.scrollTo({ top, behavior });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }

  window.history.replaceState(null, "", `#${id}`);
}
