import { BadgeCheck, CircleCheck, MapPin, Search } from "lucide-react";
import React from "react";

function HeroSection() {
  return (
    <div className="container mx-auto px-4 lg:px-0 pt-[calc(40px+40px)] lg:pt-[calc(40px+40px)]">
    <div className="bg-white flex flex-col lg:flex-row gap-8 items-center rounded-2xl">
      <div className="lg:w-1/2 flex flex-col gap-4 pt-8 lg:py-8 px-12">
        <div className="flex gap-4 items-center">
          <div className="w-fit py-1 bg-blue-100 px-3 rounded-2xl font-semibold text-blue-500 text-[10px]">
            Featured Story
          </div>
          <div className="text-xs text-slate-600">5 min read</div>
        </div>
        <div className="font-semibold text-3xl md:text-5xl mb-2">
          Insights for your Career Journey
          
        </div>
        <span className="text-slate-600 text-xs sm:text-base">
          Expert advice on job hunting, resume building, and finding the perfect workplace culture that aligns with your values.
        </span>
        <div className=" flex flex-row gap-4">
          <button
            className="bg-blue-500 py-2 text-xs sm:text-sm px-6 rounded-lg cursor-pointer text-white font-semibold "
          >
            Read Featured Story
          </button>
        </div>
      </div>
      <div className="lg:w-1/2">
        <img
          className="w-full h-auto rounded-b-2xl lg:rounded-r-2xl"
          src="https://www.printique.com/wp-content/uploads/2020/03/work-on-photo-business-1.jpg"
          alt=""
        />
      </div>
    </div>
    </div>
  );
}

export default HeroSection;
