import React from "react";
import ContentLeft from "./ContentLeft";
import ContentRight from "./ContentRight";
import { Plane } from "lucide-react";

const Body = () => {
  return (
    <div className="container mx-auto flex flex-col py-8 px-4 md:px-0">
      <div className="flex gap-4 px-4 md:px-0">
        <a className="flex text-xs md:text-base text-blue-800" href="">
          Home {``} <p className="pl-4">/</p>
        </a>
        <a className="flex text-xs md:text-base text-blue-800" href="">
          Jobs {``} <p className="pl-4">/</p>
        </a>
        <a className="text-xs md:text-base" href="">
          Search Results
        </a>
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex flex-1/4 pt-8">
          <ContentLeft />
        </div>
        <div className="flex flex-3/4">
          <ContentRight />
        </div>
      </div>
      <div className="flex items-center justify-center py-8 gap-2 text-xs sm:text-sm md:text-base">
        <div className="bg-white py-1 px-4 rounded-lg border border-slate-300 cursor-pointer">
          {"< "}
        </div>
        <div className=" text-white bg-blue-500 py-1 px-4 rounded-lg border border-slate-300 cursor-pointer">
          1
        </div>
        <div className="bg-white py-1 px-4 rounded-lg border border-slate-300 cursor-pointer">
          2
        </div>
        <div className="bg-white py-1 px-4 rounded-lg border border-slate-300 cursor-pointer">
          3
        </div>
        <div>...</div>
        <div className="bg-white py-1 px-4 rounded-lg border border-slate-300 cursor-pointer">
          8
        </div>
        <div className="bg-white py-1 px-4 rounded-lg border border-slate-300 cursor-pointer">
          {" >"}
        </div>
      </div>
      <div className="md:hidden flex flex-col gap-4 bg-gradient-to-r from-blue-500 to-blue-600 items-center text-center p-8 rounded-2xl">
        <div className="bg-slate-300/50 rounded-full p-2 text-white">
          <Plane size={30} />
        </div>
        <div className="flex flex-col">
          <div className="text-base text-white font-semibold">
            Upload your CV
          </div>
          <div className="text-sm text-slate-300">
            Let companies find you instead.
          </div>
        </div>
        <div className="bg-white py-2 w-full rounded-2xl text-sm font-semibold text-blue-500 cursor-pointer">
          Upload Now
        </div>
      </div>
    </div>
  );
};

export default Body;
