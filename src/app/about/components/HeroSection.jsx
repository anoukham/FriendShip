import { BadgeCheck, CircleCheck, MapPin, Search } from "lucide-react";
import React from "react";

function HeroSection() {
  return (
    <div className="flex flex-col py-16 mb-2 lg:py-16 px-4 lg:px-0 container mx-auto lg:pt-[calc(64px+64px)] lg:flex-row gap-8 items-center">
      <div className="lg:w-1/2 flex flex-col gap-4">
        <div className="w-fit py-1 my-4 items-center bg-blue-100 px-3 rounded-2xl">
          <div className="font-semibold text-blue-500 text-[10px]">
            WHO WE ARE
          </div>
        </div>
        <div className="font-semibold text-5xl mb-4">
          Connecting Talent with Opportunity, the{" "}
          <span className="font-semibold text-5xl text-blue-500">
            Friendly Way
          </span>
        </div>
        <span className="text-slate-600 text-xs sm:text-base">
          Access over [350,000]+ logos through Design.com’s logo maker, the
          biggest (and best) logo maker library in the world, covering every
          style and industry logo maker library in the world, covering every
          style and industry.
        </span>
        <div className=" flex flex-row gap-4 my-8">
          <button
            className="bg-blue-500 py-3 text-xs sm:text-sm px-6 rounded-lg cursor-pointer text-white font-semibold shadow-lg shadow-blue-400/20 
            transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5 hover:bg-blue-600"
          >
            Join Our Community
          </button>
          <button
            className="bg-white py-2 text-xs sm:text-sm px-4 rounded-lg cursor-pointer text-black font-semibold border-[0.5px] border-gray-200
            transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5"
          >
            Learn More
          </button>
        </div>
      </div>
      <div className="lg:w-1/2">
        <img
          className="rounded-xl w-full h-auto shadow-2xl"
          src="https://www.printique.com/wp-content/uploads/2020/03/work-on-photo-business-1.jpg"
          alt=""
        />
      </div>
    </div>
  );
}

export default HeroSection;
