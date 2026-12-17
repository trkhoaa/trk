import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Bots from "./pages/Bots.jsx";
import BotDetail from "./pages/BotDetail.jsx";
import About from "./pages/about/About.jsx";
import PrivacyPolicy from "./pages/privacy/PrivacyPolicy.jsx";
import TermsOfService from "./pages/terms/TermsOfService.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/bots" element={<Bots />} />
        <Route path="/bots/:slug" element={<BotDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
