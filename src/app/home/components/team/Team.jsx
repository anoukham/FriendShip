"use client";
import React from "react";
import { Logos } from "./logo";

import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";

const Team = () => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5,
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
    <div className="bg-white py-12 px-4 flex flex-col gap-4">
      <div className="text-xs sm:text-sm text-slate-500 text-center">
        TRUSTED BY TEAMS THAT CARE ABOUT PEOPLE
      </div>

      <Carousel responsive={responsive} autoPlay arrows={false} infinite={true} showDots={true} autoPlaySpeed={5000} itemClass="flex justify-center">
        {Logos.map((item) => (
          <div key={item.id} className="">
            <img src={item.src} alt={item.name} className="h-30 w-30" />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Team;
