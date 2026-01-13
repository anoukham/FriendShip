"use client";
import { ChevronDown, Search } from "lucide-react";
import React, { useState } from "react";
import { categoryList } from "./category";
import { listdata } from "./listdata";

const SearchPage = () => {
  const [activeCategory, setActiveCategory] = useState(1);
  return (
    <div className="container mx-auto flex flex-col gap-12 px-4 py-16">
      <div className="flex flex-col gap-4 sm:gap-0 sm:flex-row sm:justify-between">
        <div className="flex gap-2 lg:gap-4 items-center">
          {categoryList.map((item) => (
             <div
              key={item.id}
              onClick={() => setActiveCategory(item.id)}
              className={`
                cursor-pointer text-[10px] p-1 lg:text-xs sm:text-[10px] rounded-sm sm:rounded-lg sm:p-2 md:px-4 md:py-2 border
                transition-all duration-200
                ${
                  activeCategory === item.id
                    ? "bg-black text-white border-black"
                    : "bg-white text-slate-700 border-slate-400/50 hover:bg-slate-100"
                }
              `}
            >
              {item.name}
            </div>
          ))}
        </div>
        <div className="flex relative lg:w-1/4 w-3/5 sm:w-1/3 items-center bg-white rounded-sm sm:rounded-lg border border-slate-300">
          <Search className="absolute left-2 text-gray-400 w-2 h-2 sm:w-6 sm:h-6" />
          <input
            type="text"
            placeholder="Search articles, topics..."
            className="h-6 pl-6 sm:pl-8 lg:pl-10 md:h-4 lg:h-9 w-full text-[8px] sm:text-xs lg:text-sm"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 px-8 md:px-0 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {listdata.map((item, index) => {
          const Icon = item.profile;
          return (
           index<6 && <div
              key={item.id}
              className="bg-white rounded-xl flex flex-col justify-between"
            >
              <div className="">
                <img
                  className="rounded-t-xl w-full"
                  src="https://tse4.mm.bing.net/th/id/OIP.x7VmAb2DUWIrmgh5u2jgZwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt=""
                />
              </div>
              <div className="p-8">
                <div className="flex gap-4 items-center">
                  <div
                    className={`text-xs px-2 rounded-sm ${
                      item.category === "Interview"
                        ? "bg-green-100 text-green-600"
                        : item.category === "Career Growth"
                        ? "bg-blue-100 text-blue-600"
                        : item.category === "Resume"
                        ? "bg-red-100 text-red-600"
                        : item.category === "Skills"
                        ? "bg-purple-100 text-purple-600"
                        : item.category === "Employers"
                        ? "bg-orange-100 text-orange-600"
                        : item.category === "Culture"
                        ? "bg-lime-100 text-lime-600"
                        : "bg-pink-100 text-pink-600"
                    }`}
                  >
                    {item.category}
                  </div>
                  <div className="text-xs text-slate-600">{item.date}</div>
                </div>
                <div className="flex flex-col my-4">
                  <div className="font-semibold text-base">{item.title}</div>
                  <div className="text-slate-600 text-sm line-clamp-2">
                    {item.text}
                  </div>
                </div>
                <hr className="text-slate-300" />
                <div className="flex mt-4 items-center gap-4">
                  <div className="bg-amber-200 rounded-full">
                    <Icon className="w-3 h-3 sm:w-8 sm:h-8 text-slate-400" />
                  </div>
                  <div>
                    <div className="text-sm">{item.name}</div>
                    <div className="text-xs text-slate-600">{item.role}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center">
        <div className="flex items-center gap-2 bg-white w-fit px-4 py-1 sm:px-6 sm:py-2 rounded-lg border border-slate-300">
          <div className="text-xs sm:text-sm">Load More Articles</div>
          <ChevronDown />
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
