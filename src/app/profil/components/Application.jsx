"use client";
import { BadgeCheck, CircleCheck, MessageSquareText, PanelTopOpen, Rocket, Search } from "lucide-react";
import React, { useState } from "react";

const Application = () => {
  const [selectcategory, setCategory] = useState("All Requests");

  const Data = [
    { id: 1, name: "All Requests" },
    { id: 2, name: "Pending", message: "2" },
    { id: 3, name: "Accepted" },
    { id: 4, name: "Rejected" },
  ];
  return (
    <div>
      <div className="flex gap-2 text-sm">
        <div className="text-slate-600">Dashboard</div>
        <div className="text-slate-600">{">"}</div>
        <div>Requests</div>
      </div>
      <div className="py-2">
        <div className="text-xl font-semibold">Employer Requests</div>
        <div className="text-sm text-slate-600">
          Manage companies interested in your profile and track application
          status.
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4 md:gap-0 md:justify-between items-center">
        <div className="flex flex-wrap gap-2">
          {Data.map((item) => (
            <button
              key={item.id}
              onClick={() => setCategory(item.name)}
              className={`flex gap-2 px-4 py-1 cursor-pointer text-xs rounded-full
            ${
              selectcategory === item.name
                ? "bg-black text-white border border-slate-300"
                : "text-slate-600 bg-white border border-slate-300 hover:bg-slate-100"
            }
            `}
            >
              {item.name}
              {item.message && (
                <div className="text-blue-500 bg-blue-100 rounded-full px-1">
                  {item.message}
                </div>
              )}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search
            size={16}
            className="absolute z-10 top-2 left-2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search company..."
            className="bg-white pl-8 py-1 px-2 border border-slate-300 rounded-lg"
          />
        </div>
      </div>
      <div className="text-slate-200 py-4 sm:mb-4">
        <hr />
      </div>
      <div className="flex flex-col gap-4 mb-12">
        <div className="flex gap-2 sm:gap-0 flex-col sm:flex-row sm:justify-between items-center bg-white p-4 rounded-lg border-l-4 border-l-blue-500">
          <div className="flex gap-4 items-center">
            <div className="relative">  
              <div className="absolute -bottom-3 -right-2.5 z-10 bg-white border border-slate-300 p-0.5 pb-2 rounded-full">
                <BadgeCheck size={18} className="text-white fill-blue-500" />
              </div>
              <img
                className="w-12"
                src="https://th.bing.com/th/id/OIF.y1KKVDyrbCUCx9Y6S6lCqg?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt=""
              />
            </div>
            <div>
              <div className="flex flex-col sm:flex-row pb-2 sm:pb-0 sm:gap-2 sm:items-center">
                <div>TechCorp</div>
                <div className="text-xs w-fit text-blue-500 bg-blue-100 px-2 rounded-full border border-blue-200">
                  New Request
                </div>
              </div>
              <div className="text-xs text-slate-600">
                Senior UX Designer Role • San Francisco, CA (Remote)
              </div>
              <div className="text-xs text-slate-400">
                TechCorp wants to view your full Full CV and portfolio details.{" "}
                {``} <span className="text-slate-400">• 2 hours ago</span>
              </div>
            </div>
          </div>
          <div className="flex sm:flex-col gap-2">
            <div className="cursor-pointer text-sm text-center text-white bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded-lg">
              Accept
            </div>
            <div className="cursor-pointer text-sm text-center text-slate-600 hover:bg-slate-100 hover:rounded-lg px-4 py-1">
              Decline
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between items-center bg-white p-4 pl-6 rounded-lg">
          <div className="flex gap-4 items-center">
            <div className="relative">
              <div className="absolute -bottom-3 -right-2.5 z-10 bg-white border border-slate-300 p-0.5 pb-2 rounded-full">
                <BadgeCheck size={18} className="text-white fill-green-500" />
              </div>
              <img
                className="w-12"
                src="https://th.bing.com/th/id/OIF.y1KKVDyrbCUCx9Y6S6lCqg?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt=""
              />
            </div>
            <div>
              <div className="flex flex-col sm:flex-row pb-2 sm:pb-0 sm:gap-2 sm:items-center">
                <div>GreenLeaf Systems</div>
                <div className="text-xs w-fit text-yellow-500 bg-yellow-100 px-2 rounded-full border border-yellow-200">
                  • Pending Review
                </div>
              </div>
              <div className="text-xs text-slate-600">
                Frontend Developer • Austin, TX
              </div>
              <div className="text-xs text-slate-400">
                You shared your CV on Oct on They have invited you to start a
                chat to schedule an interview.
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="px-4 py-2"></div>
            <div className="cursor-pointer whitespace-nowrap text-sm text-center hover:bg-slate-100 border border-slate-300 rounded-lg px-4 py-1">
              View Details
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row sm:justify-between items-center bg-white p-4 rounded-lg border-l-4 border-l-green-500">
          <div className="flex gap-4 items-center">
            <div>
              <img
                className="w-12"
                src="https://th.bing.com/th/id/OIF.y1KKVDyrbCUCx9Y6S6lCqg?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt=""
              />
            </div>
            <div>
              <div className="flex flex-col sm:flex-row sm:gap-2 pb-2 sm:pb-0 sm:items-center">
                <div>BlueWave Inc.</div>
                <div className="flex w-fit gap-2 items-center text-xs text-green-500 bg-green-100 px-2 rounded-full border border-green-200">
                  <CircleCheck size={12} />
                  <div>Accepted</div>
                </div>
              </div>
              <div className="text-xs text-slate-600">
                Product Manager • New Yourk, NY
              </div>
              <div className="text-xs text-slate-400">
                Connection established! They have invited you to start a chat to
                schedule an interview.
              </div>
            </div>
          </div>

          <div className="flex whitespace-nowrap gap-2 items-center cursor-pointer text-sm text-center text-white bg-green-600 hover:bg-green-700 px-4 py-1 rounded-lg">
            <MessageSquareText size={14}/>
            <div>Open Chat</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between items-center bg-white p-4 pl-6 rounded-lg">
          <div className="flex gap-4 items-center">
            <div>
              <img
                className="w-12"
                src="https://th.bing.com/th/id/OIF.y1KKVDyrbCUCx9Y6S6lCqg?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt=""
              />
            </div>
            <div>
              <div className="flex flex-col sm:flex-row sm:gap-2 pb-2 sm:pb-0 sm:items-center">
                <div className="text-slate-600">RedRock</div>
                <div className="text-xs w-fit text-slate-500 bg-slate-100 px-2 rounded-full border border-slate-200">
                  Closed
                </div>
              </div>
              <div className="text-xs text-slate-500">
                Data Analyst • Chicago, IL
              </div>
              <div className="text-xs text-slate-400">
                Application declined on Oct 20th. Position has been filled.
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="px-4 py-2"></div>
            <div className="flex gap-2 items-center text-slate-400 text-sm text-center px-4 py-1">
              <PanelTopOpen size={14}/>
              <div>Archive</div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row sm:justify-between items-center bg-blue-100 rounded-lg border border-blue-200 p-4">
        <div className="flex gap-2 items-center">
          <div className="bg-white p-3 text-blue-500 rounded-full border border-slate-300">
            <Rocket size={18} />
          </div>
          <div>
            <div className="text-sm">Boost your profile visibility</div>
            <div className="text-slate-600 text-xs">
              Candidates with a complete profile get 5x more requests.
            </div>
          </div>
        </div>
        <div className="bg-white px-4 py-1 rounded-lg border border-slate-300 text-sm hover:bg-slate-100 cursor-pointer">
          Update Profile
        </div>
      </div>
    </div>
  );
};

export default Application;
