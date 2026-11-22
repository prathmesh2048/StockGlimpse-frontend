import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "./Footer";
import OneTapLogin from "../Login/oneTapLogin";
import RecentVisualizations from "./RecentVisualizations";
import { getToken } from "../utils/auth";
import Hero from "./Hero";
import PrecisionGridBackground from "./TopologyBackground.jsx";
import HowItWorks from "./HowItWorks";
import ProductDemo from "./ProductDemo.jsx";
import SecuritySection from "./SecuritySection.jsx";
import FAQSection from "./FAQsection.jsx";
import ContactSection from "./ContactSection.jsx";
import BeyondTheChart from "./BeyondTheChart.jsx";

const LandingPage = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(!!getToken());
  console.log("LandingPage rendered, isLoggedIn:", isLoggedIn);

  return (
    <div className="bg-[#020617] min-h-screen">

      {/* SEO Metadata */}
      <title>Automated Trade Analyzer: Chart Replay & Audit | Tradeye</title>
      <meta
        name="description"
        content="Stop guessing why you lose. Tradeye auto-plots your broker trades on charts, audits market context alignment, and exposes your most costly trading mistakes."
      />
      <meta name="theme-color" content="#0a0f1e" />
      <Navbar isLoggedIn={isLoggedIn} isLandingPage={true} />
      <Hero isLoggedIn={isLoggedIn} />
      <ProductDemo videoSrc="https://kgpcpncvbgjocugaugig.supabase.co/storage/v1/object/public/tradeye-public-assets/output.mp4" posterSrc="images/product_demo.jpeg" />
      <BeyondTheChart />
      <SecuritySection />
      <HowItWorks />
      <FAQSection />
      {isLoggedIn ? (
        <RecentVisualizations />
      ) : (
        <OneTapLogin onLoginSuccess={() => setIsLoggedIn(true)} />
      )}
      <ContactSection />
      <Footer />
    </div>
  );
};

export default LandingPage;