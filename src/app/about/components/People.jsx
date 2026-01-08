import React from "react";

const People = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto grid grid-cols-4 px-4 py-8">
        <div className="flex flex-col">
          <div className="font-semibold text-lg md:text-2xl text-blue-500">
            15k+
          </div>
          <div className="text-slate-600 text-xs">Jobs Filled Successfully</div>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-lg md:text-2xl text-blue-500">
            2,500+
          </div>
          <div className="text-slate-600 text-xs">Happy Comparies</div>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-lg md:text-2xl text-blue-500">
            50k+
          </div>
          <div className="text-slate-600 text-xs">Community Members</div>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-lg md:text-2xl text-blue-500">
            5
          </div>
          <div className="text-slate-600 text-xs">Years of Service</div>
        </div>
      </div>
    </div>
  );
};

export default People;
