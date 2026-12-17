import { ArrowRight, Bot, Github, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container page home-page">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> DIGITAL CREATIONS</div>
          <h1>Building things<br /><span>with a little</span> creativity.</h1>
          <p className="hero-description">Chào mừng đến với Trkhoaa — nơi mình giới thiệu những Discord bot và sản phẩm được tạo nên từ đam mê lập trình.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/bots">Khám phá bots <ArrowRight size={17} /></Link>
            <a className="button button-ghost" href="https://github.com/trkhoaa" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-orb"><Bot size={76} strokeWidth={1.25} /></div>
          <span className="float-chip chip-top">Discord bots</span>
          <span className="float-chip chip-bottom">Made with code</span>
        </div>
      </section>
      <section className="intro-section">
        <div className="section-kicker">THE COLLECTION</div>
        <h2>Những sản phẩm đang được<br />xây dựng và phát triển.</h2>
        <p>Khám phá các bot, tìm hiểu tính năng và truy cập mã nguồn của từng dự án.</p>
        <Link className="text-link" to="/bots">Xem tất cả bots <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}
