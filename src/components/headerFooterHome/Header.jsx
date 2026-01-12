"use client";

import { HeartPlus, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isopen, setIsopen] = useState(false);

  return (
    <>
      <div className="bg-white px-4 fixed z-50 w-full border-b border-gray-200">
        <header className=" container mx-auto p-2">
          <div className="grid grid-cols-2 lg:grid-cols-3 items-center">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsopen(!isopen)} className="lg:hidden">
                {isopen ? <X /> : <Menu />}
              </button>

              <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
              <div className="font-bold text-xl">FriendShip</div>
            </div>

            <div className="hidden lg:flex justify-center items-center gap-4 text-sm">
              <a className="hover:text-blue-500" href="">
                Find Jobs
              </a>
              <a className="hover:text-blue-500" href="">
                Companies
              </a>
              <a className="hover:text-blue-500" href="">
                About
              </a>
              <a className="hover:text-blue-500" href="">
                How it Work
              </a>
              <a className="hover:text-blue-500" href="">
                Contact
              </a>
            </div>

            <div className="flex justify-end lg:gap-4">
              <button className="lg:hidden bg-gray-200 p-1 rounded">
                Sign In
              </button>

              <div className="hidden lg:flex gap-4">
                <button className="hover:bg-gray-100 py-2 px-4 rounded-full cursor-pointer">
                  Sign In
                </button>
                <button className="text-green-600 font-bold bg-green-100 py-2 px-4 rounded-xl cursor-pointer hover:text-green-700 hover:bg-green-200">
                  Post a Job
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
              <a href="">Companies</a>
              <a href="">Salaries</a>
              <a href="">Career Advice</a>

              <hr />

              <button className="text-green-600 font-bold bg-green-100 py-2 rounded">
                Post a Job
              </button>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Header;
