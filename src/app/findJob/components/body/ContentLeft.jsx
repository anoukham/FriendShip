"use client";
import React, { useState } from "react";
import Salary from "./Salary";
import { Plane } from "lucide-react";

const ContentLeft = () => {
  const [salary, setSalary] = useState(800);
  const [type, setType] = useState("hourly");
  const [checkbox, setCheckbox] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="container mx-auto flex flex-col items-center md:items-start gap-8 sm:px-4 md:px-0">
      <div className="flex p-4 flex-col gap-4 md:gap-0 w-full bg-white h-fit">
        <div className="flex justify-between items-center">
          <div className="md:text-lg font-semibold">Filter Jobs</div>
          <div className="text-xs md:text-base text-blue-500 cursor-pointer">
            Clear All
          </div>
        </div>
        <div className="grid grid-cols-2 sm:flex gap-8 sm:gap-4 sm:flex-row md:flex-col">
          <div className="flex flex-col gap-2">
            <div className="text-sm md:text-base font-semibold">Job Type</div>
            <div className="flex flex-col text-sm md:text-base gap-2 text-slate-600">
              <div className="flex gap-2 items-center">
                <div>
                  <input type="checkbox" />
                </div>
                <div className="flex w-full justify-between">
                  <div>Full-time</div>
                  <div className="bg-slate-100 rounded-full px-2">120</div>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <div>
                  <input type="checkbox" />
                </div>
                <div className="flex w-full justify-between">
                  <div>Part-time</div>
                  <div className="bg-slate-100 rounded-full px-2">45</div>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <div>
                  <input type="checkbox" />
                </div>
                <div className="flex w-full justify-between">
                  <div>Contract</div>
                  <div className="bg-slate-100 rounded-full px-2">12</div>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <div>
                  <input type="checkbox" />
                </div>
                <div className="flex w-full justify-between">
                  <div>Freelance</div>
                  <div className="bg-slate-100 rounded-full px-2">8</div>
                </div>
              </div>
            </div>
          </div>
          <div className="py-4 hidden md:block">
            <hr className="text-slate-300" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-sm md:text-base font-semibold">Location</div>
            <div className="flex flex-col text-sm md:text-base text-slate-600 gap-2">
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>Remote</div>
              </div>
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>On-site</div>
              </div>
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>Hybrid</div>
              </div>
            </div>
          </div>
          <div className="py-4 hidden md:block">
            <hr className="text-slate-300" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-sm md:text-base font-semibold">
              Salary Range
            </div>
            <div>
              <Salary salary={salary} setSalary={setSalary} />
            </div>

            <div className="flex justify-between text-sm text-slate-600 pb-2">
              <div>$30k</div>
              <div>${salary}k+</div>
            </div>
            <div className="flex gap-4 md:gap-0 justify-between">
              <button
                onClick={() => setType("hourly")}
                className={`
          md:px-8 px-4 py-1 md:py-2 rounded-md text-sm transition-all cursor-pointer
          ${
            type === "hourly"
              ? "bg-blue-100 text-blue-500 border border-blue-400"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }
        `}
              >
                Hourly
              </button>

              <button
                onClick={() => setType("yearly")}
                className={`
          md:px-8 md:py-2 px-4 py-1 rounded-md text-sm transition-all cursor-pointer
          ${
            type === "yearly"
              ? "bg-blue-100 text-blue-500 border border-blue-400"
              : "border border-slate-300 hover:bg-slate-200"
          }
        `}
              >
                Yearly
              </button>
            </div>
          </div>
          <div className="py-4 hidden md:block">
            <hr className="text-slate-300" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-sm md:text-base font-semibold">
              Experience Level
            </div>
            <div className="flex flex-col text-sm md:text-base text-slate-600 gap-2">
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>Entry Level</div>
              </div>
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>Mid Level</div>
              </div>
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>Senior Level</div>
              </div>
              <div className="flex gap-2">
                <div>
                  <input type="checkbox" />
                </div>
                <div>Director/Executive</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:flex flex-col w-full gap-4 bg-gradient-to-r from-blue-500 to-blue-600 items-center text-center p-8 rounded-2xl">
        <div className="bg-slate-300/50 rounded-full p-2 text-white">
          <Plane size={50} />
        </div>
        <div className="flex flex-col">
          <div className="text-lg text-white font-semibold">Upload your CV</div>
          <div className="text-slate-300">Let companies find you instead.</div>
        </div>
        <div className="bg-white py-4 w-full rounded-2xl font-semibold text-blue-500 cursor-pointer">
          Upload Now
        </div>
      </div>
    </div>
  );
};

export default ContentLeft;
