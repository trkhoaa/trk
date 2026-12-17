import { useEffect, useRef } from "react";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export default function ScrollReveal({ text, as: Tag = "p", className = "", id }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion) return undefined;

    const words = element.querySelectorAll(".scroll-reveal-word");
    let frameId = 0;

    const updateProgress = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;

        const rect = element.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const start = viewportHeight * 0.86;
        const end = viewportHeight * 0.28;
        const totalDistance = start + rect.height - end;
        const progress = clamp((start - rect.top) / Math.max(totalDistance, 1));

        words.forEach((word, index) => {
          const wordStart = words.length > 1
            ? (index / (words.length - 1)) * 0.72
            : 0;
          const wordProgress = clamp(
            (progress - wordStart) / Math.max(1 - wordStart, 0.001)
          );

          word.style.setProperty("--word-opacity", String(0.14 + wordProgress * 0.86));
          word.style.setProperty("--word-y", `${(1 - wordProgress) * 12}px`);
          word.style.setProperty("--word-blur", `${(1 - wordProgress) * 2}px`);
        });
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
  let wordIndex = 0;

  return (
    <Tag
      id={id}
      ref={elementRef}
      className={`scroll-reveal ${className}`.trim()}
      aria-label={text}
    >
      {textParts.map((part, index) => {
        if (/^\s+$/.test(part)) return part;

        wordIndex += 1;
        return (
          <span className="scroll-reveal-word" key={index} aria-hidden="true">
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
