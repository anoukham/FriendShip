"use client";
import React, { useState } from "react";
import { useSelector, useDispatch } from 'react-redux'
import { category, listdata } from "./listdata";
import { Bookmark, LayoutGrid, LayoutList, MapPin } from "lucide-react";
import { setOpenModalFindJobDetail } from "@/store/slices/configSlice";

const ContentRight = () => {
  const [view, setView] = useState("list");
  const dispatch = useDispatch()


  return (
    <div className="container mx-auto sm:px-4 md:px-0">
      <div className="flex justify-between items-center">
        <div className="text-blue-500 font-semibold">
          1,248 {``} <span className="text-black">Jobs Found</span>
        </div>
        <div className="flex gap-4">
          <div className="flex gap-4 items-center">
            <div className="text-sm md:text-base text-slate-600">Sort by:</div>
            <div className="bg-white px-4 py-1 text-sm md:text-base rounded-md border border-slate-300">
              <select className="cursor-pointer">
                {/* <option value="" disabled>
                  -- Select an option --
                </option> */}
                {category.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="hidden lg:flex gap-4 bg-white items-center px-4 py-2 rounded-md border border-slate-300">
            <div
              onClick={() => setView("list")}
              className={`cursor-pointer ${
                view === "list" ? "text-blue-500" : "text-slate-400"
              }`}
            >
              <LayoutList />
            </div>
            <div
              onClick={() => setView("grid")}
              className={`cursor-pointer ${
                view === "grid" ? "text-blue-500" : "text-slate-400"
              }`}
            >
              <LayoutGrid />
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4 items-center my-4 text-sm md:text-base">
        <div className="flex gap-2  bg-white border border-slate-300 text-slate-600 px-4 py-1 rounded-full">
          <div>Design</div>
          <div className="cursor-pointer">x</div>
        </div>
        <div className="flex gap-2 bg-white border border-slate-300 text-slate-600 px-4 py-1 rounded-full">
          <div>Remote Only</div>
          <div className="cursor-pointer">x</div>
        </div>
        <div className="text-gray-400 border cursor-pointer border-gray-400 border-dashed rounded-full px-4 py-1">
          + Add Tag
        </div>
      </div>
      <div
        className={`grid gap-4 ${
          view === "grid" ? "grid-cols-2" : "grid-cols-1"
        }`}
      >
        {listdata.map(
          (item, index) =>
            (view === "list" ? index < 4 : index < 6) && (
              <div key={item.id} onClick={() =>{dispatch(setOpenModalFindJobDetail())}} className="bg-white rounded-xl gap-8 flex p-4">
                <div className="hidden md:block bg-gray-500 w-fit h-2/6 rounded-xl p-4">
                  profile
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <div className="text-base md:text-lg font-semibold">
                        {item.title}
                      </div>
                      <div className="flex flex-col md:flex-row gap-2 md:gap-4 text-xs md:text-sm">
                        <div className="font-semibold">{item.name} </div>
                        <div className="flex items-center gap-1">
                          <div className="text-slate-600">
                            <MapPin size={18} />
                          </div>
                          <div className="text-slate-600 ">{item.location}</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-slate-400 cursor-pointer">
                      <Bookmark />
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex gap-4 text-xs md:text-sm">
                      <div className="text-blue-700 bg-blue-100 px-2 rounded-sm">
                        {item.category.time}
                      </div>
                      <div className="text-green-700 bg-green-100 px-2 rounded-sm">
                        {item.category.salary}
                      </div>
                      <div
                        className={` px-2 rounded-sm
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
                    <div className="text-slate-600 text-xs md:text-sm">
                      {item.text}
                    </div>
                  </div>
                  <hr className="text-slate-200" />
                  <div className="flex justify-between items-center">
                    <div className="text-slate-400 text-xs md:text-sm">
                      {item.posttime}
                    </div>
                    <button className="text-blue-500 border px-2 py-1 text-sm md:text-base rounded-lg cursor-pointer">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            )
        )}
      </div>
    </div>
  );
};

export default ContentRight;
