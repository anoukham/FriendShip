import React from "react";

const Footer = () => {
  return (
    <div className="bg-white">
      <footer className="container mx-auto flex flex-col py-8 items-center gap-4">
        <div className="flex gap-8 text-slate-600 text-xs sm:text-sm">
          <div>Privacy Policy</div>
          <div>Terms of Service</div>
          <div>Contact Support</div>
        </div>
        <div className="text-slate-600 text-xs sm:text-sm">
          © 2023 FriendShip Employment Service. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
