"use client";
import React from "react";
import { Data } from "./data";
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";

const MeetTheTeam = () => {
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
    <div className="bg-white px-4 py-8 md:py-12 lg:py-16">
      <div className="container mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-4 text-center">
          <div className="font-bold sm:text-2xl">Meet the Team</div>
          <div className="text-slate-600 text-xs sm:text-sm">
            The friendly faces behind the platform.
          </div>
        </div>
        <Carousel
          responsive={responsive}
          autoPlay
          autoPlaySpeed={5000}
          itemClass="flex justify-center"
        >
          {/* <div className="grid grid-cols-4"> */}
          {Data.map((item) => {
            const Icon = item.profile;
            return (
              <div key={item.id} className="flex flex-col items-center gap-4">
                <div className="bg-gray-200 w-fit p-4 rounded-full">
                  <Icon size={64} />
                </div>
                <div className="flex flex-col text-center">
                  <div className="text-sm sm:md sm:font-semibold">{item.name}</div>
                  <div className="text-blue-500 text-xs sm:text-sm mb-2">{item.role}</div>
                  <div className="text-slate-600 text-xs sm:text-sm">{item.detail}</div>
                </div>
              </div>
            );
          })}
          {/* </div> */}
        </Carousel>
      </div>
    </div>
  );
};

export default MeetTheTeam;
