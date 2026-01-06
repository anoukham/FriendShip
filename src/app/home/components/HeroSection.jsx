import { BadgeCheck, CircleCheck, MapPin, Search } from "lucide-react";
import React from "react";

function HeroSection() {
  return (
    <div className="flex flex-col py-12 mb-6 lg:py-26 px-4 lg:px-14 lg:flex-row gap-8 items-center">
      <div className="lg:w-1/2">
        <div className="flex w-fit gap-2 py-1 my-4 items-center bg-blue-100 px-3 rounded-2xl">
          <BadgeCheck className="text-blue-500 w-4 h-4 sm:w-5 sm:h-5" />
          <div className="font-bold text-blue-500 text-xs sm:text-sm">
            VERIFIED EMPLOYMENT SERVICE
          </div>
        </div>
        <div className="font-bold text-5xl mb-2">
          Find a workplace where you truly{" "}
          <span className="font-bold text-5xl text-blue-500">belong</span>.
        </div>
        <span>
          Access over [350,000]+ logos through Design.com’s logo maker, the
          biggest (and best) logo maker library in the world, covering every
          style and industry.
        </span>
        <div className="py-6 flex flex-row gap-4">
          <button
            className="bg-blue-500 py-2 px-4 rounded text-white font-bold shadow-xl border border-gray-300
            transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5 hover:bg-blue-600"
          >
            Find a Job
          </button>
          <button
            className="bg-white py-2 px-4 rounded text-black font-bold shadow-xl border border-gray-300
            transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5"
          >
            Create Your Profile
          </button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 bg-white p-3 rounded shadow-xl">
          <div className=" flex flex-1 flex-col sm:flex-row gap-2 items-center">
            <div
              className="relative w-full flex items-center shadow bg-gray-100 rounded 
              transition-all duration-300 ease-out
              focus-within:-translate-y-0.5 focus-within:shadow-xl focus-within:bg-gray-50"
            >
              <Search className="absolute left-2 text-gray-500" />
              <input
                type="text"
                placeholder="Job title, keywords, or co"
                className="pl-10 h-9 w-full"
              />
            </div>

            <div
              className="relative w-full flex items-center shadow bg-gray-100 rounded 
              transition-all duration-300 ease-out
              focus-within:-translate-y-0.5 focus-within:shadow-xl focus-within:bg-gray-50"
            >
              <MapPin className="absolute left-2 text-gray-500" />
              <input
                type="text"
                placeholder="City, state, or zip code"
                className="pl-10 h-9 w-full"
              />
            </div>
          </div>
          <button
            className="bg-blue-500 py-2 px-4 rounded text-white font-bold border border-gray-300
            transition-all duration-300 ease-in-out hover:scale-103 hover:bg-blue-600"
          >
            Search
          </button>
        </div>
      </div>
      <div className="relative lg:w-1/2">
        <img
          className="rounded-xl w-full h-auto shadow-2xl"
          src="https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2009/07/Images.jpg"
          alt=""
        />
        <div className="flex p-2 lg:p-4 gap-4 bg-white absolute bottom-4 left-4 right-4 items-center rounded-xl">
          <CircleCheck className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 bg-green-100 p-2 rounded-full" />
          <div className="flex flex-col">
            <div className="font-bold sm:text-xl">
              1,200+ New Jobs Added Today
            </div>
            <div className="text-gray-600 text-xs">
              From verified friendly workplaces
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
