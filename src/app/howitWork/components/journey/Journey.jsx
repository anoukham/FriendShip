"use client";
import { FilePenLine, UserCircle } from "lucide-react";
import React, { useState } from "react";
import { stepsData } from "./data";

const Journey = () => {
  const [active, setActive] = useState("seeker");

  return (
    <div className="container mx-auto py-8 text-center">
      <div className="flex justify-center">
        <div className="relative bg-white rounded-md text-xs md:text-base w-fit flex">
          <div
            className={`absolute top-1 bottom-1 w-1/2 rounded-md bg-blue-500 transition-all duration-300 ease-in-out
              ${active === "seeker" ? "left-1" : "left-1/2"}
            `}
          />
          <button
            onClick={() => setActive("seeker")}
            className={`relative z-10 px-4 py-1 md:px-12 md:py-2 transition-colors duration-300 cursor-pointer
              ${active === "seeker" ? "text-white" : "text-slate-600"}
            `}
          >
            For Job Seekers
          </button>

          <button
            onClick={() => setActive("employers")}
            className={`relative z-10 px-4 md:px-12 py-1 md:py-2 transition-colors duration-300 cursor-pointer
              ${active === "employers" ? "text-white" : "text-slate-600"}
            `}
          >
            For Employers
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-12">
        <div className="font-bold sm:text-2xl">
          {active === "seeker"
            ? "Your Journey to a New Career"
            : "Your Journey to Hiring Talent"}
        </div>
        <div className="text-xs sm:text-sm text-slate-600">
          {active === "seeker"
            ? "We stripped away the noise. No ghosting, no confusing applications."
            : "Hire smarter with a simple and transparent process."}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-4 px-16">
        {stepsData[active].map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className={`relative flex flex-col gap-4 ${
                index !== stepsData[active].length - 1 ? "step-lineB step-lineS" : ""
              }`}
            >
              <div className="flex flex-col gap-4 items-center relative z-10">
                <div className="bg-white w-fit p-4 lg:p-8 rounded-full border border-blue-200">
                  <Icon size={28} className="text-blue-500" />
                </div>

                <div className="text-white text-xs bg-blue-500 rounded-full py-0.5 px-2">
                  {item.step}
                </div>
              </div>

              <div className="flex flex-col gap-2 text-center">
                <div className="text-base font-semibold">{item.title}</div>
                <div className="text-slate-600 text-xs sm:text-sm">
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Journey;
