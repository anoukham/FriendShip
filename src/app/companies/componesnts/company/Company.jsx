"use client";
import React, { useState } from "react";

import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import { stepsData } from "./logo";
import { Search, User } from "lucide-react";

const Company = () => {
  const [active, setActive] = useState("seeker");
  const [showAll, setShowAll] = useState(false);

  const employersLimited = stepsData.employers.slice(0, 5);
  const seekerLimited = stepsData.seeker.slice(0, 5);

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 640 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 639, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="bg-gray-100">
      <div className="container mx-auto text-center py-8">
        <div className="flex justify-center">
          <div className="relative bg-white rounded-md text-xs md:text-sm w-fit flex">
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
              Companies
            </button>

            <button
              onClick={() => setActive("employers")}
              className={`relative z-10 px-4 md:px-12 py-1 md:py-2 transition-colors duration-300 cursor-pointer
              ${active === "employers" ? "text-white" : "text-slate-600"}
            `}
            >
              User CV
            </button>
          </div>
        </div>
        <Carousel
          responsive={responsive}
          autoPlay
          arrows={false}
          infinite
          showDots
          key={active}
          autoPlaySpeed={5000}
          itemClass="flex justify-center"
        >
          {active === "seeker" &&
            seekerLimited.map((item) => (
              <div
                key={item.id}
                className="py-4 px-8 my-8 rounded-lg bg-white flex flex-col items-center gap-2"
              >
                <img src={item.src} className="h-20 w-20" />
                <div className="font-medium">{item.name}</div>
                <div className="cursor-pointer bg-slate-100 hover:bg-blue-500 hover:text-white px-4 py-1 rounded-lg text-sm">
                  Open {item.work} work
                </div>
              </div>
            ))}

          {active === "employers" &&
            employersLimited.map((item) => (
              <div key={item.id} className="my-8 flex justify-center">
                <div className="bg-white rounded-lg p-6 flex flex-col w-[280px] h-[300px]">
                  <div className="bg-gray-100 w-fit p-3 rounded-full mb-2">
                    <User size={20} />
                  </div>

                  <div className="font-medium text-lg">{item.name}</div>
                  <div className="text-sm text-slate-600">{item.role}</div>

                  <div className="flex flex-wrap gap-1 text-xs overflow-hidden mt-2">
                    {item.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs text-slate-500 mt-auto">
                    {item.location}
                  </div>

                  <button className="cursor-pointer mt-3 text-sm bg-blue-500 text-white py-1.5 rounded-md hover:bg-blue-600">
                    View CV
                  </button>
                </div>
              </div>
            ))}
        </Carousel>
      </div>
      <div className="text-center pb-4">
        {!showAll && (
          <button onClick={() => setShowAll(true)} className="text-blue-500 cursor-pointer">
            View All
          </button>
        )}
      </div>

      {showAll && (
        <div className="container mx-auto py-6 px-6 lg:px-0">
          <div className="flex justify-between mb-4">
            <div className="relative w-4/5 sm:w-2/4 rounded-lg flex bg-slate-100 items-center border border-slate-400">
              <Search className="absolute left-2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                className="pl-10 h-9 w-full text-sm"
              />
            </div>
            <button onClick={() => setShowAll(false)} className="text-blue-500 cursor-pointer">
              Close
            </button>
          </div>

          {active === "seeker" && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stepsData.seeker.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-lg">
                  <img src={item.src} className="h-16 mx-auto" />
                  <div className="text-center mt-2 font-medium">
                    {item.name}
                  </div>
                  <div className="flex justify-center pt-4">
                    <div className="cursor-pointer w-fit bg-slate-100 hover:bg-blue-500 hover:text-white px-4 py-1 rounded-lg text-sm">
                      Open {item.work} work
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {active === "employers" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stepsData.employers.map((item) => (
                <div key={item.id} className="my-8 flex justify-center">
                  <div className="bg-white rounded-lg p-6 flex flex-col w-[280px] h-[300px]">
                    <div className="bg-gray-100 w-fit p-3 rounded-full mb-2">
                      <User size={20} />
                    </div>

                    <div className="font-medium text-lg">{item.name}</div>
                    <div className="text-sm text-slate-600">{item.role}</div>

                    <div className="flex flex-wrap gap-1 text-xs overflow-hidden mt-2">
                      {item.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="text-xs text-slate-500 mt-auto">
                      {item.location}
                    </div>

                    <button className="cursor-pointer mt-3 text-sm bg-blue-500 text-white py-1.5 rounded-md hover:bg-blue-600">
                      View CV
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Company;
