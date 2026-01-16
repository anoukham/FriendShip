import { Headset } from "lucide-react";
import React from "react";

const HeroSection = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto py-12 px-4 md:px-0 md:py-16 pt-[calc(50px+50px)] md:pt-[calc(54px+54px)] text-center flex flex-col gap-4">
        <div className="w-full flex justify-center">
          <div className="w-fit items-center flex bg-blue-100 gap-2 py-1 px-2 rounded-full">
            <div className="text-blue-500">
              <Headset size={14} />
            </div>
            <div className="text-blue-500 text-xs">We're here to help</div>
          </div>
        </div>
        <div className="font-semibold text-3xl md:text-4xl">
          Get in touch with the FriendShip team
        </div>
        <div className="text-xs md:text-sm text-slate-600">
          Whether you are a company looking for talent or a seeker looking for
          your next adventure, drop us a line. We're here to you navigate your
          career.
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
