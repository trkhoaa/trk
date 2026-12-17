import HomeHeader from "../components/shared/HomeHeader.jsx";
import ScrollReveal from "../components/shared/ScrollReveal.jsx";

export default function Home() {
  return (
    <div className="home-page">
      <HomeHeader />

      <main className="home-main container">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="home-hero-copy">
            <p className="home-eyebrow">PERSONAL DIGITAL SPACE</p>
            <ScrollReveal
              as="h1"
              text="Ideas, made real."
              id="home-title"
              className="home-hero-title"
            />
            <ScrollReveal
              text="Một không gian nhỏ dành cho những ý tưởng và sản phẩm được tạo nên bằng code."
              className="home-hero-description"
            />
          </div>
        </section>

        <section className="home-story" aria-label="Giới thiệu">
          <div className="home-story-inner">
            <p className="home-story-kicker">A WORK IN PROGRESS</p>
            <ScrollReveal
              text="Mỗi sản phẩm đều bắt đầu từ một ý tưởng."
              className="home-statement"
            />
            <ScrollReveal
              text="Và dần thành hình qua từng dòng code."
              className="home-substatement"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
