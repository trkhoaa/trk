import { useEffect, useRef } from "react";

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

    // Reveal words as their own positions reach the lower part of the viewport.
    // Each word is permanently marked, so scrolling upward never hides it again.
    const revealVisibleWords = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const revealLine = (window.innerHeight || document.documentElement.clientHeight) * 0.9;

        words.forEach((word) => {
          if (word.classList.contains("is-revealed")) return;

          const rect = word.getBoundingClientRect();
          if (rect.top <= revealLine) {
            word.classList.add("is-revealed");
          }
        });
      });
    };

    revealVisibleWords();
    window.addEventListener("scroll", revealVisibleWords, { passive: true });
    window.addEventListener("resize", revealVisibleWords);

    return () => {
      window.removeEventListener("scroll", revealVisibleWords);
      window.removeEventListener("resize", revealVisibleWords);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const textParts = text.split(/(\s+)/);
  let wordIndex = 0;

  return (
    <Tag
      id={id}
      ref={elementRef}
      className={"scroll-reveal " + className}
      aria-label={text}
    >
      {textParts.map((part, index) => {
        if (/^\s+$/.test(part)) return part;

        const revealDelay = Math.min(wordIndex * 18, 220);
        wordIndex += 1;

        return (
          <span
            className="scroll-reveal-word"
            key={index}
            style={{ "--reveal-delay": `${revealDelay}ms` }}
            aria-hidden="true"
          >
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
