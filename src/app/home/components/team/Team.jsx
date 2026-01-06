import React from "react";
import { Logos } from "./logo";
const Team = () => {
  return (
    <div className="bg-white w-full py-6 flex flex-col gap-6 justify-center items-center">
      <div className="text-xs sm:text-sm text-gray-700">
        TRUSTED BY TEAMS THAT CARE ABOUT PEOPLE
      </div>
      <div className="flex flex-row gap-4 justify-center w-full overflow-hidden overflow-x-auto scroll-smooth">
        {Logos.map((item) => (
          <div
            key={item.id}
            className="min-w-[140px] h-20 flex items-center justify-center"
          >
            <img src={item.src} alt={item.name} className="h-20" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
