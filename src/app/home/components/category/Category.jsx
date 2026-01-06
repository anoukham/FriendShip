import React from "react";
import { categoryList } from "./list";
const Category = () => {
  return (
    <div className="px-4 py-8 lg:p-14 flex flex-col gap-2">
      <div className="flex flex-row items-center justify-between">
        <div className="sm:text-2xl font-bold">Browse by Category</div>
        <div className="text-xs sm:text-sm text-blue-500 hover:text-blue-700 hover:scale-102">
          View all categories ￫
        </div>
      </div>
      <div className="w-full flex flex-row gap-4 py-2 overflow-hidden overflow-x-auto scroll-smooth">
        {categoryList.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className="flex flex-row p-2 sm:px-4 sm:py-1 gap-2 rounded-full border items-center border-gray-300 bg-white transition-all duration-300 ease-in-out hover:bg-gray-100 hover:scale-105 hover:-translate-y-0.5"
            >
              <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm whitespace-nowrap">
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
