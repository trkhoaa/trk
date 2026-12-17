import { Github, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link className="brand footer-brand" to="/">Trkhoaa<span>.</span></Link>
          <p className="footer-note">Một góc nhỏ dành cho những sản phẩm được tạo nên bằng code.</p>
        </div>
        <a className="footer-github" href="https://github.com/trkhoaa" target="_blank" rel="noreferrer">
          <Github size={17} /> GitHub <ArrowUpRight size={14} />
        </a>
        <p className="copyright">© {new Date().getFullYear()} Trkhoaa. Built with curiosity.</p>
      </div>
    </footer>
  );
}
