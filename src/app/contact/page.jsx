import Footer from "@/components/general/Footer";
import Header from "@/components/general/Header";
import React from "react";
import HeroSection from "./components/HeroSection";
import Body from "./components/body/Body";

const FriendShipTeam = () => {
  return (
    <div className="bg-gray-100 w-full h-full mx-auto">
      <Header />
      <HeroSection />
      <Body />
      <Footer />
    </div>
  );
};

export default FriendShipTeam;
