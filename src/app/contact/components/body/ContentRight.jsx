import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import React from "react";

const ContentRight = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <div className="bg-blue-100 w-fit h-fit p-2 rounded-md text-blue-500">
            <Mail />
          </div>
          <div>
            <div className="text-sm md:text-sm font-semibold">Email Us</div>
            <div className="text-sm md:text-sm text-slate-600">
              Hello@friendship.jobs
            </div>
            <div className="text-slate-600 text-xs md:text-sm">
              General inquiries
            </div>
          </div>
        </div>
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <div className="bg-blue-100 w-fit h-fit p-2 rounded-md text-blue-500">
            <Phone />
          </div>
          <div>
            <div className="text-sm md:text-sm font-semibold">Email Us</div>
            <div className="text-sm md:text-sm text-slate-600">
              Hello@friendship.jobs
            </div>
            <div className="text-slate-600 text-xs md:text-sm">
              General inquiries
            </div>
          </div>
        </div>
        <div className="flex gap-4 bg-white p-4 rounded-lg">
          <div className="bg-blue-100 w-fit h-fit p-2 rounded-md text-blue-500">
            <MapPin />
          </div>
          <div>
            <div className="text-sm md:text-sm font-semibold">Email Us</div>
            <div className="text-sm md:text-sm text-slate-600">
              Hello@friendship.jobs
            </div>
            <div className="text-slate-600 text-xs md:text-sm">
              General inquiries
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:flex md:flex-col gap-4">
        <div className="text-2xl bg-blue-300 rounded-lg h-40 md:h-60 lg:h-100 flex justify-center items-center">
          MAP
        </div>
        <div className="flex flex-col gap-4">
          <div className="text-sm md:text-sm font-semibold">Follow us</div>
          <div className="flex gap-4">
            <div className="cursor-pointer bg-white p-2 rounded-full border border-slate-300">
              <Instagram />
            </div>
            <div className="cursor-pointer bg-white p-2 rounded-full border border-slate-300">
              <Instagram />
            </div>
            <div className="cursor-pointer bg-white p-2 rounded-full border border-slate-300">
              <Instagram />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentRight;
