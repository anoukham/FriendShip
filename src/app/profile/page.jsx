"use client";

import {
  Bookmark,
  BriefcaseBusinessIcon,
  Circle,
  CircleHelp,
  CircleUser,
  FileText,
  Handshake,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Settings,
  User,
  X,
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Overview from "./components/Overview";
import Application from "./components/Application";
import MyProfile from "./components/profile/MyProfile";
import SavedJobs from "./components/savedJobs/SavedJobs";
import Messages from "./components/Messages";
import { useEffect, useState } from "react";
import Setting from "./components/Setting";
import HelpCenter from "./components/HelpCenter";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "@/lib/actions/profileAction";
import { useUserProfile } from "@/hooks/useUserProfile";
import MyCV from "./components/mycv/MyCV";


/**
 * Profile Page - Protected Route Example
 * This page requires authentication
 */
export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [selectmenu, setSelectMenu] = useState("Overview");
  const [sidebar, SetSidebar] = useState(false);
  const [isopen, setIsopen] = useState(false);
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state);

  // useEffect(() => {
  //     dispatch(fetchProfile());
  //   }, []);

  const Data = [
    { id: 1, icon: LayoutDashboard, name: "Overview" },
    { id: 2, icon: CircleUser, name: "My Profile" },
    { id: 3, icon: FileText, name: "My CV" },
    { id: 4, icon: Bookmark, name: "Saved Jobs" },
    { id: 5, icon: BriefcaseBusinessIcon, name: "Requests" },
    { id: 6, icon: MessageSquareText, name: "Messages" },
  ];

  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useUserProfile();

  if (userLoading) {
    return <div>Loading profile...</div>;
  }

  if (userError) {
    return <div>Error loading profile</div>;
  }

  // console.log("userDATA", userData);

  return (
    <div className="bg-gray-100 sm:h-full md:h-screen min-h-full flex">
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
          <Link href="/" className="font-semibold cursor-pointer">
            FriendShip
          </Link>
        </div>

        <div className="flex flex-col gap-4 items-center bg-slate-100 p-4 rounded-lg my-4">
          <div className="bg-gray-400 rounded-full p-4">
            <User />
          </div>
          <div>
            <div className="flex items-center">
              <span className="font-medium">
               {userData?.data?.firstName || "null"} {userData?.data?.lastName || "null"}
              </span>
            </div>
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
            <button
              onClick={() => {
                setSelectMenu(Setting);
              }}
              className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2"
            >
              <Settings size={24} />
              {!sidebar && <span>Settings</span>}
            </button>
            <button
              onClick={() => {
                setSelectMenu("HelpCenter");
              }}
              className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2"
            >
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
          {!sidebar && (
            <Link href="/" className="text-lg font-semibold cursor-pointer">
              FriendShip
            </Link>
          )}
        </div>
        {!sidebar && (
          <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg my-8">
            <div className="bg-gray-400 rounded-full p-4">
              <User />
            </div>
            <div>
              <div className="flex items-center">
                <span className="font-medium">
                  {userData?.data?.firstName || "null"} {userData?.data?.lastName || "null"}
                </span>
              </div>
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
            <button
              onClick={() => {
                setSelectMenu("Setting");
              }}
              className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2"
            >
              <Settings size={24} />
              {!sidebar && <span>Settings</span>}
            </button>
            <button
              onClick={() => {
                setSelectMenu("HelpCenter");
              }}
              className="flex gap-2 cursor-pointer hover:bg-slate-100 hover:rounded-lg px-4 py-2"
            >
              <CircleHelp size={24} />
              {!sidebar && <span>Help Center</span>}
            </button>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="mt-auto text-red-500 hover:text-red-700 flex gap-2 text-sm cursor-pointer items-center justify-center hover:bg-slate-200 bg-slate-100 py-2"
        >
          <LogOut size={24} />
          {!sidebar && <span>Logout</span>}
        </button>
      </div>
      <div className="sm:p-8 p-4 w-full">
        {selectmenu === "Overview" && <Overview />}
        {selectmenu === "My Profile" && (
          <MyProfile setSelectMenu={setSelectMenu} />
        )}
        {selectmenu === "My CV" && <MyCV />}
        {selectmenu === "Saved Jobs" && <SavedJobs />}
        {selectmenu === "Requests" && <Application />}
        {selectmenu === "Messages" && <Messages />}
        {selectmenu === "Setting" && <Setting />}
        {selectmenu === "HelpCenter" && <HelpCenter />}
      </div>
    </div>
  );
}

// <div className="min-h-screen bg-gray-50 py-12 px-4">
//     <div className="max-w-3xl mx-auto">
{
  /* Header */
}
{
  /* <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-gray-900">
                            👤 Profile
                        </h1>
                        <button
                            onClick={() => signOut({ callbackUrl: "/" })}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div> */
}

{
  /* User Info Card */
}
{
  /* <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Account Information
                    </h2>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <span className="w-32 text-gray-500">Email:</span>
                            <span className="font-medium">{session?.user?.email}</span>
                        </div>
                        <div className="flex items-center">
                            <span className="w-32 text-gray-500">Name:</span>
                            <span className="font-medium">
                                {session?.user?.name || "Not updated"}
                            </span>
                        </div>
                        <div className="flex items-center">
                            <span className="w-32 text-gray-500">User ID:</span>
                            <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                                {session?.user?.id}
                            </span>
                        </div>
                    </div>
                </div> */
}

{
  /* Session Debug (Development Only) */
}
{
  /* <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-lg font-semibold text-white mb-4">
                        🔧 Debug Session (Dev Only)
                    </h2>
                    <pre className="text-green-400 text-sm overflow-auto">
                        {JSON.stringify(session, null, 2)}
                    </pre>
                </div> */
}

{
  /* Navigation */
}
{
  /* <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Other Protected Pages
                    </h2>
                    <div className="flex gap-4">
                        <Link
                            href="/favorite"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            ❤️ Favorite
                        </Link>
                        <Link
                            href="/request"
                            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                        >
                            📋 Request
                        </Link>
                        <Link
                            href="/"
                            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                        >
                            🏠 Home
                        </Link>
                    </div>
                </div> */
}
//     </div>
// </div>
