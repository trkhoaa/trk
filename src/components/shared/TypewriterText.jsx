import { useEffect, useState } from "react";

export default function TypewriterText({ text, speed = 125, className = "" }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reducedMotion) {
      setDisplayedText(text);
      return undefined;
    }

    let characterIndex = 0;
    setDisplayedText("");

    const intervalId = window.setInterval(() => {
      characterIndex += 1;
      setDisplayedText(text.slice(0, characterIndex));

      if (characterIndex >= text.length) {
        window.clearInterval(intervalId);
      }
    }, speed);

    return () => window.clearInterval(intervalId);
  }, [text, speed]);

  return (
    <span className={`typewriter-text ${className}`.trim()} aria-label={text}>
      <span aria-hidden="true">{displayedText}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}
