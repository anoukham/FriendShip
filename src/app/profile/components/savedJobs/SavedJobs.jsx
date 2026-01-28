"use client";

import React from "react";
import { listdata, time, work } from "./Data";
import { Bookmark, MapPin, Search } from "lucide-react";

const SavedJobs = () => {
  return (
    <div className="bg-gray-50 h-full p-8 flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="text-xl font-bold">SavedJob</div>
        <div className="flex sm:justify-between gap-4 sm:gap-0 sm:flex-row flex-col">
          <div className="flex flex-wrap gap-4">
            <div className="bg-white px-4 py-1 text-sm md:text-sm rounded-md border border-slate-300">
              <select className="cursor-pointer">
                <option>
                   -- Select time --
                </option>
                {time.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-white px-4 py-1 text-sm md:text-sm rounded-md border border-slate-300">
              <select className="cursor-pointer">
                <option>
                   -- Select work --
                </option>
                {work.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
          <div className="relative bg-white rounded-lg w-full flex items-center border border-slate-200">
              <Search className="absolute left-2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="SearchJob..."
                className="pl-10 h-9 w-full text-sm"
              />
            </div>
            </div>
        </div>
      </div>
      <div className="bg-gray-100 flex-1 flex flex-col gap-4 rounded-lg p-4 overflow-y-auto">
        {listdata.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              dispatch(setOpenModalFindJobDetail());
            }}
            className="bg-white rounded-xl gap-8 flex p-4"
          >
            <div className="hidden md:block bg-gray-500 w-fit h-2/6 rounded-xl p-4">
              profile
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <div className="text-sm md:text-base font-semibold">
                    {item.title}
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-4 text-xs md:text-sm">
                    <div className="text-xs md:text-sm font-semibold">
                      {item.name}{" "}
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="text-slate-600">
                        <MapPin size={14} />
                      </div>
                      <div className="text-xs md:text-sm text-slate-600 ">
                        {item.location}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-amber-400 cursor-pointer">
                  <Bookmark className="fill-amber-300" />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex gap-2 flex-wrap sm:gap-4 text-[10px] md:text-xs">
                  <div className="text-blue-700 bg-blue-100 px-2 py-0.5 rounded-sm">
                    {item.category.time}
                  </div>
                  <div className="text-green-700 bg-green-100 px-2 py-0.5 rounded-sm">
                    {item.category.salary}
                  </div>
                  <div
                    className={` px-2 rounded-sm py-0.5
                      ${
                        item.category.level === "Urgent"
                          ? "text-amber-700 bg-amber-100"
                          : item.category.level === ""
                            ? ""
                            : "text-purple-700 bg-purple-100"
                      }`}
                  >
                    {item.category.level}
                  </div>
                </div>
                <div className="text-slate-600 text-[10px] md:text-xs">
                  {item.text}
                </div>
              </div>
              <hr className="text-slate-200" />
              <div className="flex justify-between items-center">
                <div className="text-slate-400 text-[10px] md:text-xs">
                  {item.posttime}
                </div>
                <button className="text-blue-500 border px-2 py-1 text-[10px] md:text-xs rounded-lg cursor-pointer">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedJobs;
