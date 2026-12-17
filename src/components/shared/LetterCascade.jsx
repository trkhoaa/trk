export default function LetterCascade({ text, className = "" }) {
  return (
    <span className={"letter-cascade " + className} aria-label={text}>
      <span className="letter-cascade-visual" aria-hidden="true">
        {Array.from(text).map((character, index) => (
          <span className="letter-cascade-character" key={index} style={{ "--letter-index": index }}>
            {character === " " ? "\u00a0" : character}
          </span>
        ))}
      </span>
    </span>
  );
}
