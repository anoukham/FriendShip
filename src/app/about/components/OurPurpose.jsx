import { Circle, Eye, Flag } from "lucide-react";
import React from "react";

const OurPurpose = () => {
  return (
    <div className="container mx-auto px-4 py-8 md:px-12 lg:py-18">
      <div className="flex flex-col text-center gap-2">
        <div className="font-bold sm:text-2xl">Our Purpose</div>
        <div className="text-slate-600 text-xs sm:text-sm">
          Driven by a desire to make employment accessible and friendly.
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 mt-12 gap-8">
        <div className="bg-white relative overflow-hidden p-8 rounded-2xl">
          <div className="bg-blue-50 absolute -right-10 -top-10 w-32 h-32 z-20 rounded-full"></div>
          <div className="bg-blue-100 w-fit p-4 rounded-xl mb-4">
            <Flag className="text-blue-500" size={18} />
          </div>
          <div className="font-semibold text-sm sm:text-base">Our Mission</div>
          <div className="text-slate-600 text-xs sm:text-sm mt-6">
            To humanize the hiring process for everyone. We strive to create a
            platform where skills are valued, personalities, and connections are
            genuine. We exist to bridge the gap between ambitoin and
            opportunity.
          </div>
        </div>
        <div className="bg-white relative overflow-hidden p-8 rounded-2xl">
          <div className="bg-blue-50 absolute -right-10 -top-10 w-32 h-32 z-20 rounded-full"></div>
          <div className="bg-blue-100 w-fit p-4 rounded-xl mb-4">
            <Eye className="text-blue-500" size={18} />
          </div>
          <div className="font-semibold text-sm sm:text-base">Our Vision</div>
          <div className="text-slate-600 text-xs sm:text-sm mt-6">
            To humanize the hiring process for everyone. We strive to create a
            platform where skills are valued, personalities, and connections are
            genuine. We exist to bridge the gap between ambitoin and
            opportunity.
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurPurpose;
