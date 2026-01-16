"use client";
import React from "react";
import { Data } from "./data";
import { Star } from "lucide-react";
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";

const Testtionminal = () => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1023, min: 640 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 639, min: 0 },
      items: 1,
    },
  };
  return (
    <div className="px-4 py-8 lg:py-14 flex flex-col container mx-auto">
      <div className="font-bold sm:text-2xl text-center ">Success Stories</div>
      <Carousel
        responsive={responsive}
        arrows={false} 
        infinite={true} 
        showDots={true}
        autoPlay
        autoPlaySpeed={5000}
        itemClass="flex justify-center"
      >
        {Data.map((item) => {
          const Icon = item.profile;
          return (
            <div
              key={item.id}
              className="
                flex flex-col gap-4 
                bg-white p-4 m-8 rounded-2xl shadow
                w-[80%] sm:w-[250px] md:w-[280px] lg:w-[280px] 
                min-w-[320px] max-w-[320px]

              "
            >
              <div className="flex gap-1">
                {Array.from({ length: item.star }).map((_, index) => (
                  <Star key={index} className="w-3 h-3 text-yellow-500" />
                ))}
              </div>

              <div className="italic text-xs sm:text-sm text-gray-600">
                "{item.comment}"
              </div>
              <div className="flex flex-1 items-center gap-2">
                <Icon className="w-8 h-8 bg-gray-500 p-1 rounded-full" />
                <div className="flex flex-col">
                  <div className="font-bold text-xs sm:text-sm whitespace-nowrap">
                    {item.name}
                  </div>
                  <div className="text-[10px] sm:text-xs text-gray-600 whitespace-nowrap">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
};

export default Testtionminal;
