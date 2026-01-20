"use client";

import {
  ChevronDown,
  DollarSign,
  Home,
  MapPin,
  Monitor,
  ScanSearch,
  Search,
} from "lucide-react";
import React, { useState } from "react";

const Step5 = () => {
  const [employmentType, setEmploymentType] = useState("Full-time");
  const [workStyle, setWorkStyle] = useState("On-site");

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex flex-1/4 gap-8 lg:hidden">
        <div className="flex flex-col gap-2 bg-white rounded-lg p-4 border border-slate-200 shadow-md shadow-slate-200">
          <div className="flex gap-2 text-blue-500">
            <Monitor size={16} />
            <div className="text-[10px] sm:text-xs">FRIENDSHIP TIP</div>
          </div>
          <div className="text-sm">Increase your visibility</div>
          <div className="text-xs text-slate-600">
            Being flexible with your location or work style can increase your
            job matches by up to 40%
          </div>
        </div>
        <div className="flex flex-col gap-2 bg-gradient-to-r from-blue-500 to-blue-700 p-4 text-white rounded-lg shadow-md shadow-blue-200">
          <div className="bg-slate-300/40 w-fit p-2 rounded-full">
            <ScanSearch size={18} />
          </div>
          <div className="text-sm">Salary Transparency</div>
          <div className="text-xs text-slate-300">
            Defining a clear salary range helps us filter out opportunities that
            don't match your financial needs.
          </div>
        </div>
      </div>
      <div className="flex flex-col flex-3/4 bg-white rounded-lg border border-slate-200 p-8 gap-8 shadow-md shadow-slate-200">
        <div className="flex flex-col gap-2">
          <div className="sm:text-lg font-semibold">
            What kind of work are you looking for?
          </div>
          <div className="text-xs sm:text-sm text-slate-600">
            Help us match you with companies that fit your lifestyle and career
            goals.
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div>
            <div className="text-sm">Desired Job Titles</div>
            <div className="text-slate-600 text-xs">
              Add up to 5 job titles you are open to.
            </div>
          </div>
          <div className="relative">
            <Search
              size={18}
              className="text-slate-400 absolute z-10 top-2.5 left-2"
            />
            <input
              placeholder="e.g. Marketing Manager"
              className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-sm">Employment Type</div>
          <div className="text-[10px] sm:text-xs flex flex-wrap gap-4">
            {[
              "Full-time",
              "Part-time",
              "Contract",
              "Freelance",
              "Internship",
            ].map((type) => (
              <button
                key={type}
                onClick={() => setEmploymentType(type)}
                className={`py-2 px-4 rounded-full border transition
          ${
            employmentType === type
              ? "bg-blue-500 text-white border-blue-500"
              : "border-slate-300 text-slate-600 hover:bg-slate-100"
          }
        `}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="text-sm flex flex-col gap-2">
          <div>Work Style</div>
          <div className="flex flex-wrap text-[10px] gap-4 sm:text-xs">
            {["On-site", "Hybrid", "Remote"].map((style) => (
              <button
                key={style}
                onClick={() => setWorkStyle(style)}
                className={`flex gap-2 px-4 py-2 rounded-lg items-center border transition
        ${
          workStyle === style
            ? "bg-blue-50 border-blue-500 text-blue-600"
            : "border-slate-300 text-slate-600 hover:bg-slate-100"
        }
      `}
              >
                <Home size={14} />
                <span>{style}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-4 lg:gap-8 flex-col md:flex-row text-sm">
          <div className="flex-3/5 flex flex-col gap-2">
            <div>Preferred Location</div>
            <div className="relative">
              <MapPin
                size={18}
                className="text-slate-400 absolute z-10 top-2.5 left-2"
              />
              <input
                placeholder="City, State or Zip"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex gap-2 items-center">
              <input type="checkbox" className="bg-slate-100 w-4 h-4" />
              <div>I am open to relocation</div>
            </div>
          </div>
          <div className="flex-2/5 flex flex-col gap-2">
            <div className="">Salary Expectations</div>
            <div className="flex items-center gap-2 lg:gap-4">
              <div className="relative">
                <DollarSign
                  size={18}
                  className="text-slate-400 absolute z-10 top-2 left-2"
                />
                <input
                  placeholder="Min"
                  className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
              <div> - </div>
              <div className="relative">
                <DollarSign
                  size={18}
                  className="text-slate-400 absolute z-10 top-2 left-2"
                />
                <input
                  placeholder="Max"
                  className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2 justify-end items-center text-slate-600">
              <div>per year</div>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div>
        </div>
        {/* <div className="flex flex-col gap-2">
          <div className="flex flex-1 gap-4 text-sm">
            <div className="flex flex-2/3 flex-col gap-2">
              <div>Preferred Location</div>
              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute z-10 top-2.5 left-2 text-slate-400"
                />
                <input
                  placeholder="City, State or Zip"
                  className="w-full appearance-none pl-8 bg-slate-100 rounded-sm block px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div>Salary Expectations</div>
               <div className="relative">
                  <DollarSign
                    size={18}
                    className="absolute z-10 top-2.5 left-2 text-slate-400"
                  />
                  <input
                    placeholder="Min"
                    className="bg-amber-50"
                  />
                </div>
               <div className=" items-center gap-4">
               
                <div> - </div>
                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute z-10 top-2.5 left-2 text-slate-400"
                  />
                  <input
                    placeholder="Max"
                    className="appearance-none pl-8 bg-slate-100 rounded-sm block px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  />
                </div>
              </div> 
            </div>
          </div>
          <div className="flex justify-between text-xs">
            <div className="flex gap-2 items-center">
              <input type="checkbox" className="bg-slate-100 w-4 h-4" />
              <div>I am open to relocation</div>
            </div>
            <div className="flex gap-2 items-center text-slate-600">
              <div>per year</div>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div> 
        </div> */}
        <div className="text-slate-200">
          <hr />
        </div>
        <div className="flex justify-between text-xs sm:text-sm py-8">
          <button className="border border-slate-300 px-4 rounded-lg">
            ← Back
          </button>
          <button className="text-white bg-blue-500 px-6 py-2 rounded-lg">
            Next: Review ￫
          </button>
        </div>
      </div>
      <div className="lg:flex flex-col flex-1/4 gap-8 hidden lg:block">
        <div className="flex flex-col gap-2 bg-white rounded-lg p-4 border border-slate-200 shadow-md shadow-slate-200">
          <div className="flex gap-2 text-blue-500">
            <Monitor size={16} />
            <div className="text-xs">FRIENDSHIP TIP</div>
          </div>
          <div className="text-sm">Increase your visibility</div>
          <div className="text-xs text-slate-600">
            Being flexible with your location or work style can increase your
            job matches by up to 40%
          </div>
        </div>
        <div className="flex flex-col gap-2 bg-gradient-to-r from-blue-500 to-blue-700 p-4 text-white rounded-lg shadow-md shadow-blue-200">
          <div className="bg-slate-300/40 w-fit p-2 rounded-full">
            <ScanSearch size={18} />
          </div>
          <div className="text-sm">Salary Transparency</div>
          <div className="text-xs text-slate-300">
            Defining a clear salary range helps us filter out opportunities that
            don't match your financial needs.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step5;
