import React from "react";
import ContentLeft from "./ContentLeft";
import ContentRight from "./ContentRight";
import { listdata } from "@/app/findJob/components/body/listdata";
import { Pizza } from "lucide-react";
//man | base - 16px | sm - 14px
const Body = () => {
  const list = listdata.find((item) => item.id === 1);
  return (
    <div className="container mx-auto flex flex-col px-4 pt-[calc(36px+36px)]">
      <div className="flex gap-2 md:gap-4 px-4 md:px-0 pb-4 text-xs md:text-sm"> 
        <a className="flex  text-slate-600" href="">
          Home {``}
          <p className="pl-4">/</p>
        </a>
        <a className="flex text-slate-600" href="">
          Jobs {``} <p className="pl-4">/</p>
        </a>
        <a className="flex text-slate-600" href="">
          Design {``} <p className="pl-4">/</p>
        </a>
        <div>{list.title}</div>
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-3/4">
          <ContentLeft />
        </div>
        <div className="flex-1/4">
          <ContentRight />
        </div>
      </div>
      <div>
        <div className="font-bold text-lg">Similar Opportunities</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8">
          <div className="flex flex-col gap-4 bg-white p-4 rounded-lg border border-slate-300 text-sm md:text-sm">
            <div className="flex justify-between">
              <div className="bg-purple-200 p-2 rounded-lg">
                <Pizza />
              </div>
              <div className="text-slate-600">1 day ago</div>
            </div>
            <div>
              <div className="font-semibold">UX Researcher</div>
              <div className="text-slate-600">Creative Agency • Remote</div>
            </div>
            <div className="flex gap-4 md:text-sm lg:text-sm">
              <div className="bg-slate-200 w-fit px-2 rounded-sm md:rounded-md">
                Mid-Level
              </div>
              <div className="bg-slate-200 w-fit px-2 rounded-sm md:rounded-md">
                $90k-$110k
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 bg-white p-4 rounded-lg border border-slate-300 text-sm md:text-sm">
            <div className="flex justify-between">
              <div className="bg-purple-200 p-2 rounded-lg">
                <Pizza />
              </div>
              <div className="text-slate-600">1 day ago</div>
            </div>
            <div>
              <div className="font-semibold">UX Researcher</div>
              <div className="text-slate-600">Creative Agency • Remote</div>
            </div>
            <div className="flex gap-4 md:text-sm lg:text-sm">
              <div className="bg-slate-200 w-fit px-2 rounded-sm md:rounded-md">
                Mid-Level
              </div>
              <div className="bg-slate-200 w-fit px-2 rounded-sm md:rounded-md">
                $90k-$110k
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 bg-white p-4 rounded-lg border border-slate-300 text-sm md:text-sm">
            <div className="flex justify-between">
              <div className="bg-purple-200 p-2 rounded-lg">
                <Pizza />
              </div>
              <div className="text-slate-600">1 day ago</div>
            </div>
            <div>
              <div className="font-semibold">UX Researcher</div>
              <div className="text-slate-600">Creative Agency • Remote</div>
            </div>
            <div className="flex gap-4 md:text-sm lg:text-sm">
              <div className="bg-slate-200 w-fit px-2 rounded-sm md:rounded-md">
                Mid-Level
              </div>
              <div className="bg-slate-200 w-fit px-2 rounded-sm md:rounded-md">
                $90k-$110k
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
