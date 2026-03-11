import React from "react";

const Ready = () => {
  return (
    <div className="bg-blue-500 py-8 px-4 md:py-12 lg:py-16 "> 
      <div className="container mx-auto flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="text-white font-bold sm:text-2xl">
            Ready to find your place?
          </div>
          <div className="text-white text-xs sm:text-sm">
            Whether you are looking for your dream job or the perfect candidate,
            FriendShip is here to help you every step of the way.
          </div>
        </div> 
        <div className="flex justify-center gap-4">
          <button className="bg-white py-2 px-8 rounded-md text-sm sm:text-md text-blue-500 cursor-pointer">Find a Job</button>
          <button className="text-white border-[0.5px] text-sm sm:text-md border-slate-300 py-2 px-8 rounded-md cursor-pointer">Post a Job</button>
        </div>
      </div>
    </div>
  );
};

export default Ready;
