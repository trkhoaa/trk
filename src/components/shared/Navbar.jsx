import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MenuIconButton from "./MenuIcon.jsx";
import LetterCascade from "./LetterCascade.jsx";

const LETTER_CASCADE_DURATION = 1250;

function getPageTitle(pathname) {
  if (pathname === "/") return "Home";
  if (pathname === "/bots" || pathname.startsWith("/bots/")) return "Bot";
  if (pathname === "/about") return "About";
  if (pathname === "/privacy-policy") return "Privacy Policy";
  if (pathname === "/terms-of-service") return "Terms Of Service";
  return "Trkhoaa";
}

export default function Navbar() {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);
  const [titleState, setTitleState] = useState({
    pathname: "",
    visible: false
  });

  const showPageTitle =
    titleState.pathname === location.pathname && titleState.visible;

  useEffect(() => {
    setTitleState({ pathname: location.pathname, visible: false });

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReducedMotion) {
      setTitleState({ pathname: location.pathname, visible: true });
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setTitleState({ pathname: location.pathname, visible: true });
    }, LETTER_CASCADE_DURATION);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <nav className="site-header-inner container" aria-label="Điều hướng website">
        <div className="site-brand-group">
          <MenuIconButton />
          <Link
            className="site-brand"
            to="/"
            aria-label="Về trang chủ Trkhoaa"
          >
            <span className="site-brand-frame" aria-live="polite">
              <span className="site-brand-measure" aria-hidden="true">
                Trkhoaa
              </span>
              <span
                key={location.pathname}
                className={"site-brand-cascade" + (showPageTitle ? " is-faded" : "")}
                aria-hidden="true"
              >
                <LetterCascade text="Trkhoaa" />
              </span>
              <span
                className={"site-brand-page-title" + (showPageTitle ? " is-visible" : "")}
                aria-hidden={!showPageTitle}
              >
                {pageTitle}
              </span>
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
