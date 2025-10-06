// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import FooterBanner from "./components/FooterBanner";
import Nav from "./components/Nav";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";      // “Practice Areas”
import Team from "./pages/Team";
import Contacts from "./pages/Contacts";

// Scroll to top or to #hash on route change
function ScrollHandler() {
  const location = useLocation();
  React.useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        
        <Route path="/testimonials" element={<Home />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <FooterBanner />
      <Footer />
    </BrowserRouter>
  );
}
