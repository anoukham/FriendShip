"use client";

import { HeartPlus, Menu, X } from "lucide-react";
import { useState } from "react";

const HeaderAbout = () => {
  const [isopen, setIsopen] = useState(false);

  return (
    <>
      <div className="bg-white fixed z-50 w-full border-b border-gray-200">
        <header className=" container mx-auto py-2 px-4">
          <div className="grid grid-cols-2 lg:grid-cols-3 items-center">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsopen(!isopen)} className="lg:hidden">
                {isopen ? <X /> : <Menu />}
              </button>

              <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
              <div className="font-bold text-xl">FriendShip</div>
            </div>

            <div className="hidden lg:flex justify-center items-center gap-8 text-sm">
              <a className="hover:text-blue-500" href="">
                Find Jobs
              </a>
              <a className="hover:text-blue-500" href="">
                Hire Talent
              </a>
              <a className="hover:text-blue-500" href="">
                About
              </a>
              <a className="hover:text-blue-500" href="">
                Community
              </a>
            </div>

            <div className="hidden sm:flex gap-4 justify-end">
              <button className="text-black bg-gray-100 py-2 px-4 rounded-xl cursor-pointer">
                Log In
              </button>
              <button className="text-white bg-blue-500 py-2 px-4 rounded-xl cursor-pointer hover:text-green-700 hover:bg-green-200">
                Sign Up
              </button>
            </div>
          </div>

          <div
            className={`lg:hidden transition-transform duration-800 ease-in-out
            ${isopen ? "translate-x-0" : "-translate-x-35 pointer-events-none"}
            absolute top-full left-0 w-fit bg-white border`}
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <a href="">Find Jobs</a>
              <a href="">Hire Talent</a>
              <a href="">About</a>
              <a href="">Community</a>

              <hr />

              <button className="text-black font-bold bg-gray-100 py-2 rounded-xl cursor-pointer hover:bg-gray-200">
                Log In
              </button>
              <button className="text-blue-500 font-bold bg-blue-100 py-2 rounded-xl cursor-pointer hover:bg-blue-200 hover:text-blue-600">
                Sign Up
              </button>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default HeaderAbout;
