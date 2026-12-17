import { useEffect, useRef, useState } from "react";

export default function ScrollReveal({ text, as: Tag = "p", className = "", id }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  let wordIndex = 0;
  const textParts = text.split(/(\s+)/);

  return (
    <Tag
      id={id}
      ref={elementRef}
      className={`scroll-reveal ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      aria-label={text}
    >
      {textParts.map((part, index) => {
        if (/^\s+$/.test(part)) return part;

        const currentWordIndex = wordIndex;
        wordIndex += 1;

        return (
          <span
            className="scroll-reveal-word"
            style={{ "--word-index": currentWordIndex }}
            key={index}
            aria-hidden="true"
          >
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
