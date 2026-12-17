import { useEffect, useRef } from "react";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export default function ScrollReveal({ text, as: Tag = "p", className = "", id }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const words = Array.from(element.querySelectorAll(".scroll-reveal-word"));
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reducedMotion) {
      words.forEach((word) => word.classList.add("is-revealed"));
      return undefined;
    }

    let frameId = 0;
    let revealedCount = 0;

    const updateProgress = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const rect = element.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const start = viewportHeight * 0.86;
        const end = viewportHeight * 0.24;
        const totalDistance = rect.height + start - end;
        const progress = clamp((start - rect.top) / Math.max(totalDistance, 1));
        const nextCount = Math.ceil(progress * words.length);

        if (nextCount <= revealedCount) return;

        for (let index = revealedCount; index < nextCount; index += 1) {
          words[index]?.classList.add("is-revealed");
        }
        revealedCount = Math.min(nextCount, words.length);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const textParts = text.split(/(\s+)/);

  return (
    <Tag id={id} ref={elementRef} className={"scroll-reveal " + className} aria-label={text}>
      {textParts.map((part, index) => {
        if (/^\s+$/.test(part)) return part;
        return (
          <span className="scroll-reveal-word" key={index} aria-hidden="true">
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
