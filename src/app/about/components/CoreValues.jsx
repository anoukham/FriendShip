import { HeartPlus } from "lucide-react";
import React from "react";

const CoreValues = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto flex flex-col px-4 gap-16 py-8 md:py12 lg:py-16">
        <div className="flex flex-col gap-4">
          <div className="font-bold sm:text-2xl">Core Values</div>
          <div className="text-slate-600 text-xs sm:text-sm">
            the principles that guide every decision we make.
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-100 p-8 rounded-xl flex flex-col gap-4">
            <div className="bg-white w-fit px-4 py-6 rounded-xl">
              <HeartPlus className="text-blue-500" />
            </div>
            <div className="font-semibold text-sm sm:text-base">Trust & Transparency</div>
            <div className="text-slate-600 text-xs sm:text-sm">
              No hidden fees, no ghosting. We believe open communication builds
              the strongest foundations for professional relationships.
            </div>
          </div>
          <div className="bg-gray-100 p-8 rounded-xl flex flex-col gap-4">
            <div className="bg-white w-fit px-4 py-6 rounded-xl">
              <HeartPlus className="text-blue-500" />
            </div>
            <div className="font-semibold text-sm sm:text-base">Community First</div>
            <div className="text-slate-600 text-xs sm:text-sm">
              No hidden fees, no ghosting. We believe open communication builds
              the strongest foundations for professional relationships.
            </div>
          </div>
          <div className="bg-gray-100 p-8 rounded-xl flex flex-col gap-4">
            <div className="bg-white w-fit px-4 py-6 rounded-xl">
              <HeartPlus className="text-blue-500" />
            </div>
            <div className="font-semibold text-sm sm:text-base">Unwavering Support</div>
            <div className="text-slate-600 text-xs sm:text-sm">
              No hidden fees, no ghosting. We believe open communication builds
              the strongest foundations for professional relationships.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoreValues;
