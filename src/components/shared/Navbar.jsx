import { Link, NavLink } from "react-router-dom";
import MenuIconButton from "./MenuIcon.jsx";

const links = [
  { to: "/bots", label: "Bots" },
  { to: "/about", label: "Giới thiệu" },
];

export default function Navbar() {
  return (
    <header className="navbar-wrap">
      <nav className="navbar container" aria-label="Điều hướng chính">
        <div className="navbar-brand-group">
          <MenuIconButton />
          <Link className="brand" to="/" aria-label="Trkhoaa - Trang chủ">
            Trkhoaa<span>.</span>
          </Link>
        </div>

        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
