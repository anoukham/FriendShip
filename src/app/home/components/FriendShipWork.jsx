import { PartyPopper, Search, User, UserPlus } from "lucide-react";
import React from "react";

const FriendShipWork = () => {
  return (
    <div className="bg-white">
      <div className="flex flex-col gap-8 bg-white py-16 px-4 container mx-auto">
        <div className="flex flex-col text-center gap-2 items-center justify-center">
          <div className="sm:text-2xl font-bold">How FriendShip Works</div>
          <div className="text-xs md:text-sm text-gray-600">
            Our process is simple and transparent. We focus on getting you hired
            at a place you'll love.
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 px-12 gap-6 sm:gap-12 mt-12">
          <div className="flex flex-col gap-4 items-center text-center transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5">
            <div className="w-12 h-12  flex items-center justify-center bg-blue-100 rounded-xl">
              <UserPlus className="text-blue-500" size={24}/>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div className="font-bold text-sm md:text-lg">
                Create Your Profile
              </div>
              <span className="text-xs md:text-sm text-gray-600">
                Build a comprehensive profile that highlights not just your
                skills, but your personality and values.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 items-center text-center transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5">
            <div className="w-12 h-12  flex items-center justify-center bg-blue-100 rounded-xl">
              <Search className="text-blue-500" size={24}/>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div className="font-bold text-sm md:text-lg">Find & Apply</div>
              <span className="text-xs md:text-sm text-gray-600">
                Search through thousands of verified jobs. Filter by culture fit,
                benefits, and remote options.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 items-center text-center transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5">
            <div className="w-12 h-12  flex items-center justify-center bg-blue-100 rounded-xl">
              <PartyPopper className="text-blue-500" size={24}/>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div className="font-bold text-sm md:text-lg">Get Hired</div>
              <span className="text-xs md:text-sm text-gray-600">
                Connect directly with hiring managers. Receive feedback and get
                the job you deserver.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendShipWork;
