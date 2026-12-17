import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <nav className="footer-links" aria-label="Liên kết pháp lý và giới thiệu">
          <Link to="/about">About me</Link>
          <span aria-hidden="true">•</span>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span aria-hidden="true">•</span>
          <Link to="/terms-of-service">Term Of Service</Link>
        </nav>
        <p className="footer-copyright">© 2026 Trkhoaa</p>
      </div>
    </footer>
  );
}
