import { Link, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

const links = [
  { to: "/", label: "Trang chủ", end: true },
  { to: "/bots", label: "Bots" },
  { to: "/about", label: "Giới thiệu" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar-wrap">
      <nav className="navbar container" aria-label="Điều hướng chính">
        <Link className="brand" to="/" aria-label="Trkhoaa - Trang chủ">Trkhoaa<span>.</span></Link>
        <div className="nav-links">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {link.label}
            </NavLink>
          ))}
        </div>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Chuyển giao diện sáng tối" title="Chuyển giao diện">
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </nav>
    </header>
  );
}
