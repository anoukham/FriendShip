import React from "react";
import { categoryList } from "./list";
const Category = () => {
  return (
    <div className="px-4 py-8 lg:py-20 flex flex-col gap-2 container mx-auto">
      <div className="flex flex-row items-center justify-between">
        <div className="sm:text-2xl font-bold">Browse by Category</div>
        <div className="text-xs cursor-pointer sm:text-sm text-blue-500 hover:text-blue-700 hover:scale-102">
          View all categories ￫
        </div>
      </div>
      <div className="w-full flex flex-row flex-wrap gap-4 mt-8">
        {categoryList.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className="flex flex-row cursor-pointer p-2 sm:px-4 sm:py-1 gap-2 rounded-full border items-center border-slate-400/50 bg-white transition-all duration-300 ease-in-out hover:border-slate-500 hover:scale-105 hover:-translate-y-0.5"
            >
              <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400" />
              <span className="text-xs sm:text-sm whitespace-nowrap text-slate-600 font-semibold">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Category;
