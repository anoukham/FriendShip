"use client";

import { Bookmark, BriefcaseBusinessIcon, Circle, CircleHelp, CircleUser, Handshake, LayoutDashboard, LogOut, MessageSquareText, Settings, User } from "lucide-react";
import React, { useState } from "react";
import Overview from "./components/Overview";
import Application from "./components/Application";
import MyProfile from "./components/MyProfile";
import SavedJobs from "./components/SavedJobs";
import Messages from "./components/Messages";

const Profil = () => {
  const [selectmenu, setSelectMenu] = useState("Overview");

  const Data = [
    { id: 1, icon: LayoutDashboard, name: "Overview" },
    { id: 2, icon: CircleUser, name: "My Profile" },
    { id: 3, icon: Bookmark, name: "Saved Jobs" },
    { id: 4, icon: BriefcaseBusinessIcon, name: "Applications" },
    { id: 5, icon: MessageSquareText, name: "Messages" },
  ];

  return (
    <div className="bg-gray-100 h-screen flex">
      <div className="bg-white p-4 w-1/4 flex flex-col h-screen">
        <div className="flex gap-4 items-center px-2" >
          <div className="bg-blue-500 p-2 rounded-lg text-white">
            <Handshake />
          </div>
          <div className="text-lg font-semibold">FriendShip</div>
        </div>
        <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg my-8">
          <div className="bg-gray-400 rounded-full p-4">
            <User />
          </div>
          <div className="">
            <div className="text-sm">Sarah Jenkinds</div>
            <div className="text-slate-600 text-xs">Product Designer</div>
            <div className="flex gap-2 items-center text-slate-600 text-xs pt-1">
              <div className="text-white ">
                <Circle size={12} className="fill-green-500"/>
              </div>
              <div>Open to work</div>
            </div>
          </div>
        </div>
        <div className="text-sm flex flex-col gap-2">
          {Data.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setSelectMenu(item.name)}
                className={`flex gap-2 items-center py-3 px-4 rounded-lg transition cursor-pointer
          ${
            selectmenu === item.name
              ? "bg-blue-100 text-blue-500 border-slate-200"
              : "text-black hover:bg-slate-100"
          }
        `}
              >
                <Icon size={24} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
        <div className="py-4 text-slate-300">
            <hr />
        </div>
        <div className="flex flex-col gap-4">
            <div className="text-blue-800 text-sm">SUPPORT</div>
            <div className="flex flex-col text-sm ">
                <button className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2">
                    <Settings size={24}/>
                    <div>Settings</div>
                </button>
                <button className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2">
                    <CircleHelp size={24}/>
                    <div>Help Center</div>
                </button>
            </div>
        </div>
         
        <button className="mt-auto flex gap-2 text-sm cursor-pointer items-center justify-center hover:bg-slate-200 bg-slate-100 py-2">
            <LogOut size={24}/>
            <div>Logout</div>
        </button>

      </div>
      <div className="p-8 w-full">
        {selectmenu === 'Overview' && <Overview /> }
        {selectmenu === 'My Profile' && <MyProfile /> }
        {selectmenu === 'Saved Jobs' && <SavedJobs /> }
        {selectmenu === 'Applications' && <Application /> }
        {selectmenu === 'Messages' && <Messages /> }

      </div>
    </div>
  );
};

export default Profil;
