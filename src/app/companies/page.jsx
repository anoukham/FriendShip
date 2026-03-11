import Header from "@/components/general/Header";
import React from "react";
import HeroSection from "./componesnts/HeroSection";
import Company from "./componesnts/company/Company";
import Footer from "@/components/general/Footer";

const page = () => {
  return (
    <div className="mx-auto">
      <Header />
      <HeroSection />
      <Company />
      <Footer />
    </div>
  );
};

export default page;
