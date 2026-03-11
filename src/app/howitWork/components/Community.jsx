import { BadgeCheck } from "lucide-react";
import React from "react";

const Community = () => {
  return (
    <div className="container mx-auto px-4 py-8 my-8 rounded-2xl border-[0.5] border-slate-100 bg-white grid grid-cols-1 md:grid-cols-2">
      <div className="p-8">
        <img
          className="rounded-xl w-full"
          src="https://nypost.com/wp-content/uploads/sites/2/2018/11/110418-work-feature.jpg?quality=90&strip=all&w=1200"
          alt=""
        />
      </div>
      <div className="flex flex-col gap-6 px-4 py-4">
        <div className="flex gap-2 items-center">
          <div>
            <BadgeCheck className="text-blue-500" size={18} />
          </div>
          <div className="text-blue-500 text-[10px] font-semibold">
            VERIFIED REVIEWS
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="font-bold sm:text-2xl">Community Driven Success</div>
          <div className="text-slate-600 text-xs sm:text-sm">
            "FriendShip changed how I View job hunting. It wasn't about sending
            resumes into a black hole; it was about meeting people who actually
            valued my skills. I found my current role in 2 weeks."
          </div>
        </div>
        <div>
          <div className="font-semibold text-xs sm:text-sm">Sarah Jenkins</div>
          <div className="text-slate-600 text-xs sm:text-sm">
            Product Designer @ TechFlow
          </div>
        </div>
        <div className="text-white text-xs sm:text-sm cursor-pointer bg-blue-500 w-fit py-2 px-4 rounded-lg">
          Find Your Job ￫
        </div>
      </div>
    </div>
  );
};

export default Community;
