import MenuIconButton from "./MenuIcon.jsx";
import TypewriterText from "./TypewriterText.jsx";

export default function HomeHeader() {
  return (
    <header className="home-header container">
      <div className="home-brand-group">
        <MenuIconButton />
        <TypewriterText text="Trkhoaa" className="home-wordmark" />
      </div>
    </header>
  );
}
