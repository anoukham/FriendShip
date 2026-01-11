import React from "react";

const HeroSection = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 pt-[calc(48px_+_48px)] pb-12 lg:pb-16  lg:pt-[calc(64px+64px)] flex flex-col gap-4 text-center">
        <div className="font-semibold text-4xl md:text-6xl">
          Connecting Talent with <br />
          <span className="text-blue-500">Opportunity</span>
        </div>
        <div className="text-xs sm:text-base text-slate-600">
          Simple, transparent, friendly. Whether you are looking for your next
          career <br /> move or building your dream team, we make the process
          human.
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
