import React from "react";

const OurJourney = () => {
  return (
    <div className="container mx-auto px-4 md:px-16 lg:px-32 py-8 md:py-12 lg:py-16">
      <div className="md:text-2xl font-bold text-center">Our Journey</div>
      <div className="grid grid-cols-1 mt-16 gap-8">
        <div className="relative flex gap-8 items-center">
          <div className="text-end pr-8 flex-1">
            <div className="font-semibold">2019</div>
            <div className="text-blue-500 text-sm">The idea</div>
          </div>
          <div className="circle-right"></div>
          <div className="bg-white p-4 rounded-xl flex-1">
            FriendShip started in a small coffee shop with a simple question:
            "Why is hiring so impersonal?"
          </div>
        </div>
        <div className="relative flex gap-8 items-center">
          <div className="bg-white p-4 text-end rounded-xl flex-1">
            we launched our beta version, connecting our first 100 job seekers
            whit local startups.
          </div>
          <div className="circle-right"></div>
          <div className="text-start pl-8 flex-1">
            <div className="font-semibold">2021</div>
            <div className="text-blue-500 text-sm">Launch Day</div>
          </div>
        </div>
        <div className="relative grid grid-cols-2 gap-8 items-center">
          <div className="text-end pr-8">
            <div className="font-semibold">Today</div>
            <div className="text-blue-500">Global Community</div>
          </div>
          <div className=" bg-white p-4 rounded-xl">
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
