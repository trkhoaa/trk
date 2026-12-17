import { useLocation } from "react-router-dom";
import MenuIconButton from "./MenuIcon.jsx";

function getPageTitle(pathname) {
  if (pathname === "/") return "Home";
  if (pathname === "/bots" || pathname.startsWith("/bots/")) return "Bot";
  if (pathname === "/about") return "About";
  if (pathname === "/privacy-policy") return "Privacy Policy";
  if (pathname === "/terms-of-service") return "Terms of Service";
  return "";
}

export default function Navbar() {
  const { pathname } = useLocation();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="site-header">
      <nav className="site-header-inner container" aria-label="Điều hướng website">
        <MenuIconButton />
        {pageTitle && <span className="site-page-title" aria-current="page">{pageTitle}</span>}
      </nav>
    </header>
  );
}
