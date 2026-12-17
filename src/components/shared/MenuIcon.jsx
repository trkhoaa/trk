import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink, useLocation } from "react-router-dom";
import { Bot, ExternalLink, Home, MessageCircle, X } from "lucide-react";
import LetterCascade from "./LetterCascade.jsx";

const discordUrl = "https://discord.com/app";

function menuLinkClass({ isActive }) {
  return isActive ? "menu-link is-active" : "menu-link";
}

export default function MenuIconButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [animateBrand, setAnimateBrand] = useState(false);
  const hasAnimatedBrandRef = useRef(false);
  const location = useLocation();
  const previousPathRef = useRef(location.pathname);

  useEffect(() => {
    if (!isOpen) {
      setAnimateBrand(false);
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (previousPathRef.current === location.pathname) return undefined;

    previousPathRef.current = location.pathname;

    // Keep the drawer visible briefly so the selected page can appear first.
    const closeTimeoutId = window.setTimeout(() => {
      setIsOpen(false);
    }, 180);

    return () => window.clearTimeout(closeTimeoutId);
  }, [location.pathname]);

  const handleInternalNavigation = (event) => {
    // Selecting the current page should still close the drawer.
    if (event.currentTarget.getAttribute("href") === location.pathname) {
      window.setTimeout(() => setIsOpen(false), 180);
    }
  };

  const menuOverlay = (
    <div
      className={"menu-backdrop" + (isOpen ? " is-open" : "")}
      aria-hidden={!isOpen}
      onClick={(event) => {
        // Only a click on the area outside the drawer closes it.
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <aside
        id="site-menu-panel"
        className="menu-panel"
        role="dialog"
        aria-modal={isOpen}
        aria-label="Menu điều hướng"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="menu-panel-header">
          <span className="menu-panel-brand">{animateBrand ? <LetterCascade text="Trkhoaa" /> : "Trkhoaa"}</span>
          <button
            className="menu-close-button"
            type="button"
            aria-label="Đóng menu"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <nav className="menu-links" aria-label="Điều hướng chính">
          <NavLink to="/" end className={menuLinkClass} onClick={handleInternalNavigation}>
            <span className="menu-link-icon"><Home size={19} strokeWidth={1.9} /></span>
            <span>Home</span>
          </NavLink>

          <NavLink to="/bots" className={menuLinkClass} onClick={handleInternalNavigation}>
            <span className="menu-link-icon"><Bot size={19} strokeWidth={1.9} /></span>
            <span>Bot</span>
          </NavLink>

          <span className="menu-separator" aria-hidden="true" />

          <a
            className="menu-link"
            href={discordUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
          >
            <span className="menu-link-icon"><MessageCircle size={19} strokeWidth={1.9} /></span>
            <span>Discord</span>
            <ExternalLink className="menu-external-icon" size={14} aria-hidden="true" />
          </a>
        </nav>

        <p className="menu-panel-caption">A little space for ideas and creations.</p>
      </aside>
    </div>
  );

  return (
    <>
      <button
        className={"menu-icon-button" + (isOpen ? " is-open" : "")}
        type="button"
        aria-label={isOpen ? "Đóng menu" : "Mở menu"}
        aria-expanded={isOpen}
        aria-controls="site-menu-panel"
        onClick={() => {
          setIsOpen((current) => {
            if (!current && !hasAnimatedBrandRef.current) {
              hasAnimatedBrandRef.current = true;
              setAnimateBrand(true);
            }
            return !current;
          });
        }}
      >
        <span className="menu-icon-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      {createPortal(menuOverlay, document.body)}
    </>
  );
}
