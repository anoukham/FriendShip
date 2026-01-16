import { FilePenLine } from "lucide-react";
import React from "react";

const DreamTeam = () => {
  return (
    <div className="container mx-auto px-4 text-center my-24">
      <div className="flex flex-col gap-4">
        <div className="font-bold sm:text-2xl">Build Your Dream Team</div>
        <div className="text-xs sm:text-sm text-slate-600">
          Hiring doesn't have to be a headache. We bring you qualified
          candidates who fit your culture, fast.
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4 px-16 my-16">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 items-center">
            <div className="bg-white w-fit p-4 lg:p-6 rounded-full border border-blue-200 relative step-line1 step-lineS1">
              <FilePenLine size={28} className="text-blue-500" />
            </div>
            <div className="text-white text-xs bg-blue-500 rounded-full py-0.5 px-2">
              Step 1
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-sm sm:text-base font-semibold">Post a Job</div>
            <div className="text-slate-600 text-xs sm:text-sm">
              Create a detailed listing in minutes. Our templates help you
              describe the role and culture effectively.
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 items-center">
            <div className="bg-white w-fit p-4 lg:p-6 rounded-full border border-blue-200 relative step-line1 step-line2 step-lineS1 step-lineS2">
              <FilePenLine size={28} className="text-blue-500 " />
            </div>
            <div className="text-white text-xs bg-blue-500 rounded-full py-0.5 px-2">
              Step 2
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-sm sm:text-base font-semibold">
              Smart Matching
            </div>
            <div className="text-slate-600 text-xs sm:text-sm">
              Create a detailed listing in minutes. Our templates help you
              describe the role and culture effectively.
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 items-center">
            <div className="bg-white w-fit p-4 lg:p-6 rounded-full border border-blue-200 relative step-line1 step-line2 step-lineS1 step-lineS2">
              <FilePenLine size={28} className="text-blue-500" />
            </div>
            <div className="text-white text-xs bg-blue-500 rounded-full py-0.5 px-2">
              Step 3
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-sm font-semibold sm:text-base">Interview</div>
            <div className="text-slate-600 sm:text-sm text-xs">
              Create a detailed listing in minutes. Our templates help you
              describe the role and culture effectively.
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 items-center">
            <div className="bg-white w-fit lg:p-6 p-4 rounded-full border border-blue-200 relative step-line2 step-lineS2">
              <FilePenLine size={28} className="text-blue-500" />
            </div>
            <div className="text-white text-xs bg-blue-500 rounded-full py-0.5 px-2">
              Step 4
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-sm font-semibold sm:text-base">
              Hire & Onboard
            </div>
            <div className="text-slate-600 text-xs sm:text-sm">
              Create a detailed listing in minutes. Our templates help you
              describe the role and culture effectively.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DreamTeam;
