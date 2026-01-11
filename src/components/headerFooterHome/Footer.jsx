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
        <div className="py-8 lg:py-12 flex flex-col lg:flex-row gap-10">
          <div className="flex flex-col w-full gap-4 lg:w-1/5 sm:items-center lg:items-start">
            <div className="flex gap-2 items-center">
              <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
              <div className="font-bold text-xl">FriendShip</div>
            </div>
            <div className="text-gray-600">
              Connecting people and companies with trust and transparency.
            </div>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 sm:gap-12 gap-4 md:gap-20 lg:gap-0">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => toggle(0)}
                className="w-full flex justify-between items-center font-bold sm:pointer-events-none"
              >
                For Candidates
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
                <div className="flex flex-col gap-1 text-gray-600">
                  <a className="hover:text-black" href="">
                    Browse Jobs
                  </a>
                  <a className="hover:text-black" href="">
                    Browse Companies
                  </a>
                  <a className="hover:text-black" href="">
                    Salary Search
                  </a>
                  <a className="hover:text-black" href="">
                    Career Advice
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => toggle(1)}
                className="w-full flex justify-between items-center font-bold sm:pointer-events-none"
              >
                For Employers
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
                <div className="flex flex-col gap-1 text-gray-600">
                  <a className="hover:text-black" href="">
                    Post a Job
                  </a>
                  <a className="hover:text-black" href="">
                    Pricing
                  </a>
                  <a className="hover:text-black" href="">
                    Hiring Solutions
                  </a>
                  <a className="hover:text-black" href="">
                    Resources
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => toggle(2)}
                className="w-full flex justify-between items-center font-bold sm:pointer-events-none"
              >
                Company
                <ChevronDown
                  className={`sm:hidden transition-transform duration-300 ${
                    isopen === 2 ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300
                ${isopen === 2 ? "max-h-40" : "max-h-0"}
                sm:max-h-full`}
              >
                <div className="flex flex-col gap-1 text-gray-600">
                  <a className="hover:text-black" href="">
                    About Us
                  </a>
                  <a className="hover:text-black" href="">
                    Contact
                  </a>
                  <a className="hover:text-black" href="">
                    Privacy Policy
                  </a>
                  <a className="hover:text-black" href="">
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="text-gray-300" />

        <div className="flex justify-between py-6">
          <div className="text-xs sm:text-sm text-gray-600">
            © 2023 FriendShip Inc. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Bird className="text-gray-600 cursor-pointer transition-all duration-300 ease-in-out hover:text-gray-900 hover:scale-105 hover:-translate-y-0.5" />
            <Instagram className="text-gray-600 cursor-pointer transition-all duration-300 ease-in-out hover:text-gray-900 hover:scale-105 hover:-translate-y-0.5" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
