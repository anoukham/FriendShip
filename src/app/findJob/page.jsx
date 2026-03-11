import React from "react";
import HeroSection from "./components/HeroSection";
import Body from "./components/body/Body";
import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import Modal from "./components/Modal";

const FindJobPage = () => {
  return (
    <div className="bg-gray-100 w-full h-full mx-auto relative">
      <Header />
      <HeroSection />
      <Body />    
      <Modal />
      <Footer />
    </div>
  );
};

export default FindJobPage;
