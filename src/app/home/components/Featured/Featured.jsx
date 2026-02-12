import React from "react";
import { Works } from "./data";

const Featured = () => {
  return (
    <div className="flex flex-col py-8 px-4 lg:py-24 gap-4 container mx-auto">
      <div className="flex flex-col items-center text-center gap-2">
        <div className="sm:text-2xl font-bold">Featured Opportunities</div>
        <div className="text-xs md:text-sm text-gray-600">
          Hand-picked jobs from companies with verified great cultures.
        </div>
      </div>
      <div className="grid md:grid-cols-3 overflow-hidden overflow-x-auto gap-4 mt-4">
        {Works.map((item,index) => (
         index<6&& <div
            key={item.id}
            className="bg-white  rounded-xl p-4 flex flex-col gap-4 border border-gray-200"
          >
            <div className="flex flex-row justify-between">
              <div className="font-bold rounded bg-gray-200 py-2 px-4">
                {item.username?.charAt(0).toUpperCase()}
              </div>
              <div className={`${item.postime}`}>

              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="font-bold text-sm">{item.name}</div>
              <div className="text-xs text-gray-600">{item.location}</div>
              <div className="flex flex-row gap-2 items-center mt-2">
                <div className="text-xs bg-gray-200 p-1 rounded whitespace-nowrap">
                  {item.working.one}
                </div>
                <div className="text-xs bg-gray-200 p-1 rounded whitespace-nowrap">
                  {item.working.two}
                </div>
                <div className="text-xs bg-gray-200 p-1 rounded whitespace-nowrap">
                  {item.salary}
                </div>
              </div>
            </div>
            <hr className="text-gray-200" />
            <div className="flex flex-row justify-between items-center">
              <div className="text-xs text-gray-400">{item.postime}</div>
              <button className="text-blue-500 font-bold text-sm hover:text-blue-700 hover:scale-103 cursor-pointer">
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-8 font-semibold shadow-md text-sm p-3 cursor-pointer px-8 rounded-lg bg-white w-fit transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-105 hover:-translate-y-0.5">
        View All Jobs ￫
      </div>
    </div>
  );
};

export default Featured;
