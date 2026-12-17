import { Link } from "react-router-dom";
import MenuIconButton from "./MenuIcon.jsx";
import LetterCascade from "./LetterCascade.jsx";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-header-inner container" aria-label="Điều hướng website">
        <div className="site-brand-group">
          <MenuIconButton />
          <Link className="site-brand" to="/" aria-label="Trkhoaa - Trang chủ">
            <LetterCascade text="Trkhoaa" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
