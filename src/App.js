import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createContext, useState, useEffect, lazy, Suspense } from "react";

// 1. Critical Public Pages (Loaded immediately to prevent visual delays)
import LandingPage from "./LandingPage/LandingPage";
import LoginPage from "./Login/LoginPage";
import SignupPage from "./Login/SignupPage";

import {
  PrivacyPolicy,
  TermsAndConditions,
  RefundPolicy,
} from "./Legal/LegalPages";

// 2. Heavy Application & Dashboard Screens (Lazy-loaded on demand)
const ChartScreen = lazy(() => import("./Chart/ChartScreen"));
const DashBoard = lazy(() => import("./ChartDashboards/Dashboard"));
const FileUpload = lazy(() => import("./Onboarding/FileUpload"));
const SelectBroker = lazy(() => import("./Onboarding/SelectBroker"));
const Profile = lazy(() => import("./profile/Profile"));
const History = lazy(() => import("./History/History"));
const SubscriptionPlans = lazy(
  () => import("./Subscription/SubscriptionPlans"),
);
const Analytics = lazy(() => import("./Analytics/analytics"));
const DemoChart = lazy(() => import("./Demo/Demo"));

// 3. Lightweight Auth Utility Pages (Lazy-loaded on demand)
const AuthCallback = lazy(() => import("./AuthRedirect/AuthCallback"));
const ForgotPasswordPage = lazy(() => import("./Login/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("./Login/ResetPasswordPage"));
const WhyYouSellTooEarly = lazy(() => import("./Blogs/WhyYouSellTooEarly"));
const DownloadGrowwAngelOneTradebook = lazy(() => import("./Blogs/DownloadGrowwAngelOneTradebook"));
const TradeyeVsExcelTradesvizEdgewonk = lazy(() => import("./Blogs/TradeyeVsExcelTradesvizEdgewonk"));
const MaeMfe = lazy(() => import("./Blogs/MaeMfe"));
const TradeReview = lazy(() => import("./Blogs/TradeReview"));

// A simple loading skeleton used while a heavy dashboard route chunk downloads
const PageLoader = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      fontFamily: "sans-serif",
    }}
  >
    <div>Loading application...</div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Main Entry Points */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Heavy Functional Application Routes */}
          <Route path="/chart-screen" element={<ChartScreen />} />
          <Route path="/temp" element={<DashBoard />} />
          <Route path="/demo" element={<DemoChart />} />
          <Route path="/history" element={<History />} />
          <Route path="/upload-file" element={<FileUpload />} />
          <Route path="/select-broker" element={<SelectBroker />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/pricing" element={<SubscriptionPlans />} />
          <Route path="/analytics" element={<Analytics />} />

          {/* Auth Flow Utilities */}
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* legal pages */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />
          <Route path="/refund-policy" element={<RefundPolicy />} />

          {/* Blog */}
          <Route path="/blogs/why-you-sell-too-early" element={<WhyYouSellTooEarly />} />
          <Route path="/blogs/download-groww-angel-one-tradebook" element={<DownloadGrowwAngelOneTradebook />} />
          <Route path="/blogs/tradeye-vs-excel-tradesviz-edgewonk" element={<TradeyeVsExcelTradesvizEdgewonk />} />
          <Route path="/blogs/mae-mfe-explained" element={<MaeMfe />} />
          <Route path="/blogs/weekly-trade-review-checklist" element={<TradeReview />} />

        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
