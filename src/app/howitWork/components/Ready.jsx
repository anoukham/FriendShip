import React from "react";

const Ready = () => {
  return (
    <div className="bg-blue-500">
      <div className="container mx-auto px-4 py-12 flex flex-col gap-8">
        <div className="flex flex-col text-center gap-4">
          <div className="font-bold text-white sm:text-2xl">
            Ready to start your journey?
          </div>
          <div className="text-xs text-white sm:text-sm">
            Join thousands of professionals and companies building a better
            future together.
          </div>
        </div>
        <div className="flex justify-center items-center gap-4">
          <div className="text-blue-500 bg-white px-8 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer">
            Join as Job Seeker
          </div>
          <div className="text-white border-[0.5] border-white px-8 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer">
            Join as Employer
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ready;
