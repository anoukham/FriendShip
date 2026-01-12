import { BriefcaseBusiness, Earth, HeartPlus, Mail } from "lucide-react";
import React from "react";

const FooterFindJob = () => {
  return (
    <div className="bg-white py-4">
      <footer className="container mx-auto flex items-center">
        <div className="flex flex-1/3 gap-2 items-center">
          <HeartPlus className="w-8 h-8 text-blue-500 bg-blue-100 p-2 rounded-xl" />
          <div className="font-bold text-lg">FriendShip</div>
        </div>
        <div className="flex flex-1/3 justify-center text-xs sm:text-sm text-gray-600">
            © 2024 FriendShip Inc. All rights reserved.
          </div>
        <div className="flex flex-1/3 justify-end gap-4">
            <Earth className="text-gray-600 cursor-pointer transition-all duration-300 ease-in-out hover:text-gray-900 hover:scale-105 hover:-translate-y-0.5" />
            <Mail className="text-gray-600 cursor-pointer transition-all duration-300 ease-in-out hover:text-gray-900 hover:scale-105 hover:-translate-y-0.5" />
          </div>
      </footer>
    </div>
  );
};

export default FooterFindJob;
