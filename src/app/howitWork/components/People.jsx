import { Heart } from "lucide-react";
import React from "react";

const People = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto py-12 lg:16 gap-4 grid grid-cols-1 justify-center md:grid-cols-3">
        <div className="flex w-full items-center justify-center">
          <div className="bg-gray-100 w-1/2 md:w-3/4 lg:w-full py-8 gap-4 flex flex-col items-center rounded-2xl">
            <div>
              <Heart className="text-blue-500" size={24} />
            </div>
            <div className="text-center flex flex-col gap-2">
              <div className="font-semibold sm:text-lg">500+</div>
              <div className="text-xs text-slate-600 sm:text-sm">
                MATCHES MADE
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full items-center justify-center">
          <div className="bg-gray-100 w-1/2 md:w-3/4 lg:w-full py-8 gap-4 flex flex-col  items-center rounded-2xl">
            <div>
              <Heart className="text-blue-500" size={24} />
            </div>
            <div className="text-center flex flex-col gap-2">
              <div className="font-semibold sm:text-lg">120+</div>
              <div className="text-xs text-slate-600 sm:text-sm">
                ACTIVE EMPLOYERS
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full items-center justify-center">
          <div className="bg-gray-100 w-1/2 md:w-3/4 lg:w-full py-8 gap-4 flex flex-col items-center rounded-2xl">
            <div>
              <Heart className="text-blue-500" size={24} />
            </div>
            <div className="text-center flex flex-col gap-2">
              <div className="font-semibold sm:text-lg">5k+</div>
              <div className="text-xs text-slate-600 sm:text-sm">
                HAPPY JOB SEEKERS
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default People;
