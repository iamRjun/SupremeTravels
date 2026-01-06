// src/pages/HomePage.tsx
import React from "react";
import Header from "../components/layout/Header";
import HeroSection from "../components/HeroSection";
import BenefitsSection from "../components/BenefitsSection";
import FAQSection from "../components/FAQSection";
import Footer from "../components/layout/Footer";

const HomePage: React.FC = () => {
  // For now, we'll simulate a passenger user
  const userRole = "admin" as const;
  const userName = "Rajendra";

  return (
    <div className="min-h-screen flex flex-col">
      <Header userRole={userRole} userName={userName} />
      <main className="flex-grow">
        <HeroSection />
        <BenefitsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
