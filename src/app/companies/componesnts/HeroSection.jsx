import { FileUser, MapPin, Search } from "lucide-react";
import Link from "next/link";
import React from "react";

const HeroSection = () => {
  return (
    <div className="container mb-16 mx-auto px-4 lg:px-0 pt-[calc(40px+40px)] lg:pt-[calc(40px+40px)]">
      <div className="flex flex-col gap-8">
        <div className="text-center justify-center flex flex-col gap-4">
          <div className="text-3xl md:text-5xl font-semibold">Companies</div>
          <div className="text-slate-600">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse nemo
            nostrum veniam laborum cumque neque officiis harum saepe incidunt
            eaque pariatur consequatur nulla reprehenderit, laudantium enim,
            dicta rerum eos nisi voluptate illum quia, atque accusamus. Nam non
            dolorem aliquam ipsa quas quia magni, molestiae ipsum voluptatibus
            architecto atque consequatur consequuntur.
          </div>
          <div className="flex justify-center items-center">
            <div className="relative w-1/2 rounded-lg flex items-center border border-slate-200">
              <FileUser className="absolute left-2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                className="pl-10 h-9 w-full text-sm"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-center text-center">
        <div className="flex text-xs sm:text-base gap-4 sm:gap-12 relative bg-black w-fit text-white px-8 sm:px-18 py-4 rounded-lg">
          <div className="flex flex-col">
            <div>218</div>
            <div>Applicant</div>
          </div>
          <div>
            <div>28</div>
            <div>Company</div>
          </div>
          <div>
            <div>275</div>
            <div>Job Position</div>
          </div>
          <div className="absolute z-10 -bottom-3 sm:-bottom-6 right-0 left-0">
          <Link 
          href="/cv"
          className="bg-blue-500 text-white w-fit py-2 px-8 rounded-lg cursor-pointer">
            Create CV Now
          </Link>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
