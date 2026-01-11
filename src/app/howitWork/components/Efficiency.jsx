import { BriefcaseBusiness } from "lucide-react";
import React from "react";

const Efficiency = () => {
  return (
    <div className="container mx-auto px-4 py-8 my-8 lg:my-12 gap-4 bg-white rounded-2xl border-[0.5] border-slate-100 grid grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col gap-6 px-4">
        <div className="flex gap-2 items-center">
          <div>
            <BriefcaseBusiness className="text-blue-500" size={14} />
          </div>
          <div className="text-blue-500 text-[10px] font-semibold">
            For GROWING TEAMS
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="font-bold sm:text-2xl">Efficiency Meets Quality</div>
          <div className="text-xs sm:text-sm text-slate-600">
            "The quality of candidates on FriendShip is unmatched. We cut our
            time-to-hire by 40% and found developers who truly aligned with our
            startup mentality."
          </div>
        </div>
        <div>
          <div className="text-xs sm:text-sm font-semibold">Marcus Chen</div>
          <div className="text-xs sm:text-sm text-slate-600">
            CTO @ InnovationLabs
          </div>
        </div>
        <div className="text-white text-xs sm:text-sm cursor-pointer bg-blue-500 w-fit py-2 px-4 rounded-lg">
          Post a Job Now ￫
        </div>
      </div>
      <div className="p-4">
        <img
          className="rounded-xl h-60 w-full"
          src="https://daily.wordreference.com/wp-content/uploads/2017/04/work.jpg"
          alt=""
        />
      </div>
    </div>
  );
};

export default Efficiency;
