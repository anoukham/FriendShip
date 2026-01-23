"use client";

import {
  Bookmark,
  BriefcaseBusinessIcon,
  Circle,
  CircleHelp,
  CircleUser,
  Handshake,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Settings,
  User,
  X,
} from "lucide-react";
import React, { useState } from "react";
import Overview from "./components/Overview";
import Application from "./components/Application";
import MyProfile from "./components/MyProfile";
import SavedJobs from "./components/SavedJobs";
import Messages from "./components/Messages";

const Profil = () => {
  const [selectmenu, setSelectMenu] = useState("Overview");
  const [sidebar, SetSidebar] = useState(false);
  const [isopen, setIsopen] = useState(false);

  const Data = [
    { id: 1, icon: LayoutDashboard, name: "Overview" },
    { id: 2, icon: CircleUser, name: "My Profile" },
    { id: 3, icon: Bookmark, name: "Saved Jobs" },
    { id: 4, icon: BriefcaseBusinessIcon, name: "Requests" },
    { id: 5, icon: MessageSquareText, name: "Messages" },
  ];

  return (
    <div className="bg-gray-100 sm:h-screen h-full flex">

    {/* MENU MOBILE */}

      <button
        onClick={() => setIsopen(!isopen)}
        className="lg:hidden flex pl-4 pt-8"
      >
        {isopen ? <X /> : <Menu />}
      </button>

      <div
        className={`lg:hidden px-4 py-4 transition-transform duration-800 ease-in-out
            ${isopen ? "translate-x-0" : "-translate-x-50 pointer-events-none"}
            absolute z-20 top-1/12 left-0 w-fit bg-white border`}
      >
        <div className={`flex gap-4 items-center pb-2`}>

          <div className="bg-blue-500 p-2 rounded-lg text-white">
            <Handshake />
          </div>
          <div className="font-semibold">FriendShip</div>
        </div>

        <div className="flex flex-col gap-4 items-center bg-slate-100 p-4 rounded-lg my-4">
            <div className="bg-gray-400 rounded-full p-4">
              <User />
            </div>
            <div>
              <div className="text-sm">Sarah Jenkinds</div>
              <div className="text-xs text-slate-600">Product Designer</div>
              <div className="flex gap-2 items-center text-slate-600 text-xs pt-1">
                <div className="text-white ">
                  <Circle size={12} className="fill-green-500" />
                </div>
                <div>Open to work</div>
              </div>
            </div>
          </div>

        <div className=" flex flex-col text-xs">
          {Data.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setSelectMenu(item.name)}
                className={`flex gap-2 items-center py-2 px-4 rounded-lg transition cursor-pointer
          ${
            selectmenu === item.name
              ? "bg-blue-100 text-blue-500 border-slate-200"
              : "text-black hover:bg-slate-100"
          }
        `}
              >
                <Icon size={24} />
                {!sidebar && <span>{item.name}</span>}
              </button>
            );
          })}

          <hr />

          <div className="text-blue-800 text-sm px-4 pt-2">SUPPORT</div>
          <div className="flex flex-col text-sm ">
            <button className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2">
              <Settings size={24} />
              {!sidebar && <span>Settings</span>}
            </button>
            <button className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2">
              <CircleHelp size={24} />
              {!sidebar && <span>Help Center</span>}
            </button>
          </div>
          
          <button className="mt-auto flex gap-2 text-sm cursor-pointer items-center justify-center hover:bg-slate-200 bg-slate-100 py-2">
          <LogOut size={24} />
          {!sidebar && <span>Logout</span>}
        </button>
        </div>
      </div>


      {/* MENU LAPTOP */}
      <div
        className={`hidden bg-white h-screen p-4 lg:flex flex-col transition-all duration-300
          ${sidebar ? "w-20" : "w-100"}
        `}
      >
        <div
          className={`flex gap-4 items-center px-2 ${sidebar ? "flex-col pb-4" : "flex-row"}
        `}
        >
          <button
            onClick={() => SetSidebar(!sidebar)}
            className="hover:bg-slate-100 rounded"
          >
            {sidebar ? "➡️" : "⬅️"}
          </button>

          <div className="bg-blue-500 p-2 rounded-lg text-white">
            <Handshake />
          </div>
          {!sidebar && <div className="text-lg font-semibold">FriendShip</div>}
        </div>
        {!sidebar && (
          <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg my-8">
            <div className="bg-gray-400 rounded-full p-4">
              <User />
            </div>
            <div>
              <div className="text-sm">Sarah Jenkinds</div>
              <div className="text-xs text-slate-600">Product Designer</div>
              <div className="flex gap-2 items-center text-slate-600 text-xs pt-1">
                <div className="text-white ">
                  <Circle size={12} className="fill-green-500" />
                </div>
                <div>Open to work</div>
              </div>
            </div>
          </div>
        )}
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
                {!sidebar && <span>{item.name}</span>}
              </button>
            );
          })}
        </div>
        <div className="py-4 text-slate-300">
          <hr />
        </div>
        <div className="flex flex-col gap-4">
          {!sidebar && <div className="text-blue-800 text-sm">SUPPORT</div>}
          <div className="flex flex-col text-sm ">
            <button className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2">
              <Settings size={24} />
              {!sidebar && <span>Settings</span>}
            </button>
            <button className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2">
              <CircleHelp size={24} />
              {!sidebar && <span>Help Center</span>}
            </button>
          </div>
        </div>
        <button className="mt-auto flex gap-2 text-sm cursor-pointer items-center justify-center hover:bg-slate-200 bg-slate-100 py-2">
          <LogOut size={24} />
          {!sidebar && <span>Logout</span>}
        </button>
      </div>
      <div className="sm:p-8 p-4 w-full">
        {selectmenu === "Overview" && <Overview />}
        {selectmenu === "My Profile" && <MyProfile />}
        {selectmenu === "Saved Jobs" && <SavedJobs />}
        {selectmenu === "Requests" && <Application />}
        {selectmenu === "Messages" && <Messages />}
      </div>
    </div>
  );
};

export default Profil;
