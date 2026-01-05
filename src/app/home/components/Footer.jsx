"use client";

import { Bird, ChevronDown, HeartPlus, Instagram } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [isopen, setIsopen] = useState(null);

  const toggle = (index) => {
    setIsopen(isopen === index ? null : index);
  };
  return (
    <>
      <footer className="bg-white w-full px-4 sm:px-14">
        <div className=" py-8 sm:py-12 flex flex-col sm:flex-row gap-10">
          <div className="flex flex-col w-full gap-4 sm:w-1/5">
            <div className="flex gap-2 items-center">
              <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
              <div className="font-bold text-xl">FriendShip</div>
            </div>
            <div className="text-gray-600">
              Connecting people and companies with trust and transparency.
            </div>
          </div>
          <div className="flex flex-1 gap-2 sm:gap-0 flex-col sm:flex-row">
            <div className="w-full sm:w-1/3 flex flex-col gap-4">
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
                className={`
            overflow-hidden transition-all duration-300
            ${isopen === 0 ? "max-h-40" : "max-h-0"}
            sm:max-h-full`}
              >
                <div className="flex flex-col gap-1 text-gray-600">
                  <a href="">Browse Jobs</a>
                  <a href="">Browse Companies</a>
                  <a href="">Salary Search</a>
                  <a href="">Career Advice</a>
                </div>
              </div>
            </div>
            <div className="w-full sm:w-1/3 flex flex-col gap-4">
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
                className={`
            overflow-hidden transition-all duration-300
            ${isopen === 1 ? "max-h-40" : "max-h-0"}
            sm:max-h-full`}
              >
                <div className="flex flex-col gap-1 text-gray-600">
                  <a href="">Post a Job</a>
                  <a href="">Pricing</a>
                  <a href="">Hiring Solutions</a>
                  <a href="">Resources</a>
                </div>
              </div>
            </div>
            <div className="w-full sm:w-1/3 flex flex-col gap-4">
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
                className={`
            overflow-hidden transition-all duration-300
            ${isopen === 2 ? "max-h-40" : "max-h-0"}
            sm:max-h-full`}
              >
              <div className="flex flex-col gap-1 text-gray-600">
                <a href="">About Us</a>
                <a href="">Contact</a>
                <a href="">Privacy Policy</a>
                <a href="">Terms of Service</a>
              </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="text-gray-300" />
        <div className="flex justify-between py-4">
          <div className="text-xs sm:text-sm text-gray-600">
            © 2023 FriendShip Inc. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Bird className="text-gray-600" />
            <Instagram className="text-gray-600" />
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
