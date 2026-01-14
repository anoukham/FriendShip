import { listdata } from "@/app/findJob/components/body/listdata";
import { BadgeCheck } from "lucide-react";
import React from "react";

const ContentRight = () => {
  const list = listdata.find((item) => item.id === 1);

  return (
    <div className="bg-white mb-8 lg:mb-0">
      <div className=" bg-gradient-to-r from-green-950 to-sky-200 rounded-t-lg h-25"></div>
      <div className="flex flex-col gap-4 px-4 md:px-8 py-4">
        <div className="flex gap-4 items-center">
          <div className="bg-green-800 p-6 rounded-lg">Profile</div>
          <div className="flex gap-2 items-center">
            <div className="font-semibold text-base md:text-lg">Solutions</div>
            <BadgeCheck className="text-blue-500" />
          </div>
        </div>
        <div className="text-slate-600 text-sm">{list.text}</div>
        <div className="text-slate-300">
          <hr />
        </div>
        <div className="flex flex-col text-sm">
          <div className="flex justify-between">
            <div className="text-slate-600">Headquarters</div>
            <div className="font-semibold md:text-sm">{list.location}</div>
          </div>
          <div className="flex justify-between">
            <div className="text-slate-600">Founded</div>
            <div className="font-semibold text-sm">2018</div>
          </div>
          <div className="flex justify-between">
            <div className="text-slate-600">Company Size</div>
            <div className="font-semibold text-sm">50-200 Employees</div>
          </div>
        </div>

        <div className="bg-blue-400 h-30 rounded-lg flex justify-center items-center">
          MAP
        </div>
        <div className="flex justify-between">
          <div className="border border-slate-300 text-sm sm:text-base px-8 md:px-12 py-2 rounded-lg">
            Follow
          </div>
          <div className="border border-slate-300 text-sm sm:text-base px-8 md:px-12 py-2 rounded-lg">
            Contact
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentRight;
