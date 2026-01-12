import React from "react";

const OurJourney = () => {
  return (
    <div className="container mx-auto px-4 md:px-16 lg:px-32 py-8 md:py-12 lg:py-16">
      <div className="sm:text-2xl font-bold text-center">Our Journey</div>
      <div className="flex flex-col mt-12 gap-8 items-center">
        
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-x-8 items-center ">
          <div className="lg:text-end text-center lg:pr-8 flex-1 lg:w-1/2">
            <div className="text-sm sm:text-base font-semibold">2019</div>
            <div className="text-blue-500 text-xs sm:text-sm">The Idea</div>
          </div>
          <div className="bg-white text-xs sm:text-base text-center p-4 lg:text-start rounded-xl flex-1 relative circle-left ">
            FriendShip started in a small coffee shop with a simple question:
            "Why is hiring so impersonal?"
          </div>
       
          
       </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-x-8 items-center ">

          <div className="lg:hidden text-center flex-1">
            <div className="text-sm font-semibold">2021</div>
            <div className="text-blue-500 text-xs sm:text-sm">Launch Day</div>
          </div>
          <div className="bg-white text-xs sm:text-base p-4 text-center lg:text-end rounded-xl flex-1 relative circle-right ">
            we launched our beta version, connecting our first 100 job seekers
            whit local startups.
          </div>
       
          <div className="hidden lg:block text-start pl-8 flex-1 w-1/2">
            <div className="text-base font-semibold">2021</div>
            <div className="text-blue-500 text-sm">Launch Day</div>
          </div>
       </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-x-8 items-center">
          <div className="text-center lg:text-end lg:pr-8 flex-1 lg:w-1/2">
            <div className="text-sm sm:text-base font-semibold">Today</div>
            <div className="text-blue-500 text-xs sm:text-sm">Global Community</div>
          </div>
        
          <div className=" bg-white text-center text-xs sm:text-base lg:text-start p-4 rounded-xl flex-1 relative circle-left">
            Serving over 50,000 members worldwide, we are just getting started
            on our mission to revolutionize work. Serving over 50,000 members
            worldwide, we are just getting started on our mission to
            revolutionize work.
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurJourney;

