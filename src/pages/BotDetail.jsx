import { useParams, Link } from "react-router-dom";

export default function BotDetail() {
  const { slug } = useParams();
  return (
    <section className="container page simple-page">
      <div className="section-kicker">BOT DETAILS</div>
      <h1>{slug}<span>.</span></h1>
      <p>Trang giới thiệu chi tiết sản phẩm sẽ được hoàn thiện ở giai đoạn tiếp theo.</p>
      <Link className="text-link" to="/bots">← Quay lại danh sách bots</Link>
    </section>
  );
}
