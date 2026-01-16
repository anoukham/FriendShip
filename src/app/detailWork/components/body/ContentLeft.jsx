import { BadgeCheck, CheckCircle2, Heart, HeartPulse } from "lucide-react";
import React from "react";
import { listdata } from "@/app/findJob/components/body/listdata";

const ContentLeft = () => {
  const list = listdata.find((item) => item.id === 1);
  return (
    <div className="flex flex-col gap-8">
      <div className="bg-white pr-2 sm:pl-4 py-4 md:pr-4 md:pl-8 md:py-8 rounded-lg">
        <div className="flex flex-col sm:flex-row items-center sm:justify-between">
          <div className="flex items-center">
            <div className="p-4">
              <div className="bg-gray-800 p-2 rounded-lg">profile</div>
            </div>
            <div>
              <div className="font-semibold text-xl md:text-2xl">
                {list.title}
              </div>
              <div className="flex gap-2 items-center">
                <div className="text-slate-600 md:text-base text-sm">
                  {list.name}
                </div>
                <BadgeCheck size={16} className="text-blue-500" />
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="items-center flex gap-2 text-xs md:text-sm lg:text-base font-semibold bg-slate-200 rounded-lg px-2 md:px-4 py-2">
              <div>
                <Heart size={18} />
              </div>
              <div>Save</div>
            </div>
            <div className="bg-blue-500 text-white text-xs md:text-sm lg:text-base font-semibold rounded-lg px-4 py-2 md:px-8">
              Apply Now
            </div>
          </div>
        </div>
        <div className="sm:flex grid grid-cols-2 px-4 sm:px-0 gap-4 text-xs mt-4 sm:mt-0 md:text-sm lg:text-base">
          <div className="bg-slate-200 rounded-sm px-4 py-1 sm:py-0">
            Romote
          </div>
          <div className="bg-slate-200 rounded-sm px-4 py-1 sm:py-0">
            {list.category.time}
          </div>
          <div className="bg-slate-200 rounded-sm px-4 py-1 sm:py-0">
            {list.category.salary}
          </div>
          <div className="bg-slate-200 rounded-sm px-4 py-1 sm:py-0">
            {list.posttime}
          </div>
        </div>
      </div>
      <div className="bg-white p-4 md:p-8 flex rounded-lg flex-col gap-8 lg:mb-18">
        <div className="flex flex-col gap-4">
          <div className="font-semibold text-base md:text-lg">
            About the role
          </div>
          <div className="text-slate-600 md:text-base text-sm">{list.text}</div>
        </div>
        <div>
          <div className="font-semibold text-base md:text-lg pb-2">
            Responsibilities
          </div>
          <div className="flex flex-col gap-2 md:text-base text-sm">
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="font-semibold text-base md:text-lg pb-2">
            Benefits & Perks
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex gap-4 items-center text-sm md:text-base bg-slate-100 p-4 rounded-lg">
              <div className="bg-blue-200 p-2 text-blue-500 rounded-md">
                <HeartPulse />
              </div>
              <div>Full Health Insurance</div>
            </div>
            <div className="flex gap-4 items-center text-sm md:text-base bg-slate-100 p-4 rounded-lg">
              <div className="bg-blue-200 p-2 text-blue-500 rounded-md">
                <HeartPulse />
              </div>
              <div>Full Health Insurance</div>
            </div>
            <div className="flex gap-4 items-center text-sm md:text-base bg-slate-100 p-4 rounded-lg">
              <div className="bg-blue-200 p-2 text-blue-500 rounded-md">
                <HeartPulse />
              </div>
              <div>Full Health Insurance</div>
            </div>
            <div className="flex gap-4 items-center text-sm md:text-base bg-slate-100 p-4 rounded-lg">
              <div className="bg-blue-200 p-2 text-blue-500 rounded-md">
                <HeartPulse />
              </div>
              <div>Home Office Stipend</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentLeft;
