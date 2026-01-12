"use client";

import { Bird, ChevronDown, HeartPlus, Instagram } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [isopen, setIsopen] = useState(null);

  const toggle = (index) => {
    setIsopen(isopen === index ? null : index);
  };

  return (
    <div className="bg-white px-4">
      <footer className=" container mx-auto text-sm">
        <div className="py-8 md:py-12 lg:py-16 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/2 flex">
            <div className="flex flex-col w-full gap-4 md:w-full lg:w-1/2 sm:items-center md:items-start">
              <div className="flex gap-2 items-center">
                <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
                <div className="font-bold text-xl">FriendShip</div>
              </div>
              <div className="text-gray-600 text-xs md:text-sm">
                A Community-diven marketplace built on relationships, trust and
                transparency. Connecting talent with opportunity, the friendly
                way.
              </div>
            </div>
            <div className="hidden lg:block"></div>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 sm:gap-12 gap-4 md:gap-20 lg:gap-0">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => toggle(0)}
                className="w-full flex justify-between text-xs md:text-sm items-center font-semibold sm:pointer-events-none"
              >
                PLATFORM
                <ChevronDown
                  className={`sm:hidden transition-transform duration-300 ${
                    isopen === 0 ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300
                ${isopen === 0 ? "max-h-40" : "max-h-0"}
                sm:max-h-full`}
              >
                <div className="flex flex-col gap-4 text-slate-600 md:text-sm">
                  <a className="hover:text-black" href="">
                    Find Jobs
                  </a>
                  <a className="hover:text-black" href="">
                    Hire Telent
                  </a>
                  <a className="hover:text-black" href="">
                    Pricing
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => toggle(1)}
                className="w-full flex justify-between text-xs md:text-sm items-center font-semibold sm:pointer-events-none"
              >
                COMPANY
                <ChevronDown
                  className={`sm:hidden transition-transform duration-300 ${
                    isopen === 1 ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300
                ${isopen === 1 ? "max-h-40" : "max-h-0"}
                sm:max-h-full`}
              >
                <div className="flex flex-col gap-4 text-slate-600 md:text-sm">
                  <a className="hover:text-black" href="">
                    About Us
                  </a>
                  <a className="hover:text-black" href="">
                    Careers
                  </a>
                  <a className="hover:text-black" href="">
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="text-gray-300" />

        <div className="flex justify-between py-6">
          <div className="text-xs sm:text-sm items-center text-gray-600">
            © 2023 FriendShip Inc. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Bird
              size={20}
              className="text-slate-600 transition-all duration-300 ease-in-out cursor-pointer hover:text-slate-900 hover:scale-105 hover:-translate-y-0.5"
            />
            <Instagram
              size={20}
              className="text-slate-600 transition-all duration-300 ease-in-out cursor-pointer hover:text-slate-900 hover:scale-105 hover:-translate-y-0.5"
            />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
