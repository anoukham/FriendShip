"use client";

import { HeartPlus, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isopen, setIsopen] = useState(false);

  return (
    <>
      <div className="bg-gray-100 fixed z-50 w-full border-b border-gray-200">
        <header className=" container mx-auto py-2 px-4 md:px-0">
          <div className="grid grid-cols-2 items-center">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsopen(!isopen)} className="lg:hidden">
                {isopen ? <X /> : <Menu />}
              </button>

              <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
              <div className="font-bold text-xl">FriendShip</div>
            </div>

            <div className="hidden lg:flex justify-end items-center gap-8 text-sm cursor-pointer">
              <a className="hover:text-blue-500" href="">
                Find Jobs
              </a>
              <a className="hover:text-blue-500" href="">
                For Employers
              </a>
              <a className="hover:text-blue-500" href="">
                How It Works
              </a>
              <div className="hidden md:flex gap-8 justify-end">
                <button className="text-black cursor-pointer">Sign In</button>
                <button className="text-white bg-blue-500 py-2 px-4 rounded-lg cursor-pointer hover:text-green-700 hover:bg-green-200">
                  Join Now
                </button>
              </div>
            </div>
          </div>

          <div
            className={`lg:hidden transition-transform duration-800 ease-in-out
            ${isopen ? "translate-x-0" : "-translate-x-35 pointer-events-none"}
            absolute top-full left-0 w-fit bg-white border`}
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <a href="">Find Jobs</a>
              <a href="">For Employers</a>
              <a href="">How It Works</a>

              <hr className="md:hidden" />

              <button className="md:hidden text-black font-bold bg-gray-100 py-2 rounded-xl cursor-pointer hover:bg-gray-200">
                Sign In
              </button>
              <button className="md:hidden text-white font-bold bg-blue-500 py-2 rounded-xl cursor-pointer hover:bg-blue-200 hover:text-blue-600">
                Join Now
              </button>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Header;
