import { CheckCircle2 } from "lucide-react";
import React from "react";

const ManageWork = () => {
  return (
    <div className="px-4 py-8 lg:py-12 lg:px-14 bg-white">
      <div className="container mx-auto grid sm:grid-cols-2 grid-cols-1 bg-gray-100 rounded-xl sm:rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-gray-300">
        <div className="p-8 flex flex-col gap-4">
          <div className="text-blue-500 font-bold text-[10px] sm:text-xs bg-blue-100 w-fit py-1 px-2 rounded-full">
            FOR CANDIDATES
          </div>
          <div className="flex flex-col gap-2">
            <div className="font-bold sm:text-2xl">
              Advance your career with confindence.
            </div>
            <div className="flex gap-2 items-center text-xs sm:text-sm">
              <CheckCircle2 className="text-green-500 w-4 h-4 sm:w-5 sm::h-5" />
              <div>Verfied companies with healthy cultures</div>
            </div>
            <div className="flex gap-2 items-center text-xs sm:text-sm">
              <CheckCircle2 className="text-green-500 w-4 h-4 sm:w-5 sm::h-5" />
              <div>Transparent salary data on every listing</div>
            </div>
            <div className="flex gap-2 items-center text-xs sm:text-sm">
              <CheckCircle2 className="text-green-500 w-4 h-4 sm:w-5 sm::h-5" />
              <div>Direct chat with hiring managers</div>
            </div>
          </div>
          <div className="flex flex-col flex-1 justify-end text-blue-500 font-bold text-sm hover:text-blue-600 hover:scale-101">
            Upload your resume ￫
          </div>
        </div>
        <div className="p-8 flex flex-col gap-4">
          <div className="text-green-500 font-bold text-[10px] sm:text-xs bg-gray-200 w-fit py-1 px-2 rounded-full">
            FOR EMPLOYERS
          </div>
          <div className="flex flex-col gap-2">
            <div className="font-bold sm:text-2xl">
              Build your dream team effortlessly.
            </div>
            <div className="flex gap-2 items-center text-xs sm:text-sm">
              <CheckCircle2 className="text-green-500 w-4 h-4 sm:w-5 sm::h-5" />
              <div>Access to top-tier pre-vetted talent</div>
            </div>
            <div className="flex gap-2 items-center text-xs sm:text-sm">
              <CheckCircle2 className="text-green-500 w-4 h-4 sm:w-5 sm::h-5" />
              <div>AI-powered candidate matching</div>
            </div>
            <div className="flex gap-2 items-center text-xs sm:text-sm">
              <CheckCircle2 className="text-green-500 w-4 h-4 sm:w-5 sm::h-5" />
              <div>Fast-track hiring process tools</div>
            </div>
          </div>
          <div className="flex flex-col cursor-pointer flex-1 justify-end text-green-500 font-bold text-sm hover:text-green-600 hover:scale-101">
            Upload your resume ￫
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageWork;
