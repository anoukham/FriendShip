import {
  Briefcase,
  Heart,
  CalendarRange,
  Star,
  Eye,
  Bookmark,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";
import React, { useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { fetchProfile } from "@/lib/actions/profileAction";
import { useDispatch, useSelector } from "react-redux";
import { useUserProfile } from "@/hooks/useUserProfile";

const Overview = () => {
  //   const boxData = [
  //   {id: 1,title: "Applied Jobs",value: 12,icon: Briefcase,iconBg: "bg-blue-100",iconColor: "text-blue-500",},
  //   {id: 2,title: "Saved Jobs",value: 8,icon: Heart,iconBg: "bg-pink-100",iconColor: "text-pink-500",},
  //   {id: 3,title: "Interviews",value: 3,icon: CalendarRange,iconBg: "bg-green-100",iconColor: "text-green-500",},
  //   {id: 4,title: "Profile Score",value: "85%",icon: Star,iconBg: "bg-yellow-100",iconColor: "text-yellow-500",},
  // ];
  const { data: session, status } = useSession();
  const dispatch = useDispatch();
  const { profile } = useSelector(
      (state) => state
    );
  const { data: userData, isLoading: userLoading, error: userError } = useUserProfile();

  const listdata = [
    {
      id: 1,
      title: "Senior Product Designer",
      name: "TechFlow Inc.",
      location: "San Francisco, CA (Hybrid)",
      category: {
        time: "Full-time",
        salary: "$120k-$150k",
        level: "Senior Level",
      },
      posttime: "Posted 5 hours ago",
    },
    {
      id: 2,
      title: "Frontend Developer",
      name: "Creative Solutions",
      location: "Remote",
      category: { time: "Contract", salary: "$60-$80 / hr", level: "Urgent" },
      posttime: "Posted 5 hours ago",
    },
    {
      id: 3,
      title: "Marketing Manager",
      name: "EcoGrow",
      location: "Austin, TX",
      category: { time: "Full-time", salary: "$90k-$110k", level: "Mid Level" },
      posttime: "Posted 5 hours ago",
    },
    {
      id: 4,
      title: "Data Analyst",
      name: "FinTech Corp",
      location: "New York, NY (HYybrid)",
      category: { time: "Full-time", salary: "$100k-$130k", level: "Level" },
      posttime: "Posted 5 hours ago",
    },
    {
      id: 5,
      title: "Backend",
      name: "oneIC",
      location: "New York",
      category: {
        time: "Part-time",
        salary: "$80k-$100k",
        level: "Junior Level",
      },
      posttime: "Posted 5 hours ago",
    },
    {
      id: 6,
      title: "Full Stack",
      name: "oneIC",
      location: "New York",
      category: {
        time: "Part-time",
        salary: "$80k-$100k",
        level: "Junior Level",
      },
      posttime: "Posted 5 hours ago",
    },
  ];

  console.log('aek', userData)
  return (
    <div className="">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-xl font-semibold">
            Good morning, {``}
            <span className="font-medium">
              {userData?.data?.firstName || "null"} {userData?.data?.lastName || "null"}
            </span>
          </div>
          <div className="text-slate-600 text-sm">
            Ready to find your next adventure? You have{``}{" "}
            <span className="text-blue-500">3 new job matches</span> today.
          </div>
        </div>
        <button className="whitespace-nowrap flex gap-2 text-xs items-center bg-white px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 cursor-pointer">
          <CalendarRange size={16} />
          <div>Edit Availability</div>
        </button>
      </div>
      {/* <div className="grid grid-cols-4 gap-4 mt-6">
        {boxData.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl p-4 border border-slate-200 flex justify-between items-center"
            >
              <div>
                <div className="text-sm text-slate-500">{item.title}</div>
                <div className="text-2xl font-semibold">{item.value}</div>
              </div>

              <div className={`p-3 rounded-lg ${item.iconBg}`}>
                <Icon className={`${item.iconColor}`} size={20} />
              </div>
            </div>
          );
        })}
      </div> */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:gap-4 py-4 lg:py-8 text-xs lg:text-sm">
        <div className="flex justify-between bg-white p-4 rounded-lg border border-slate-300">
          <div className="flex flex-col gap-4">
            <div className="text-blue-500 bg-blue-100 w-fit px-1 lg:px-2 py-2 lg:py-3 rounded-lg">
              <Eye size={20} />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div className="text-slate-600">Profile Views</div>
              <div className="text-lg">12</div>
            </div>
          </div>
          <div className="bg-green-100 h-fit py-1 px-2 text-green-700 rounded-lg text-xs">
            +15%
          </div>
        </div>
        <div className="flex justify-between bg-white p-4 rounded-lg border border-slate-300">
          <div className="flex flex-col gap-4">
            <div className="text-orange-500 bg-orange-100 w-fit px-1 lg:px-2 py-2 lg:py-3 rounded-lg">
              <BriefcaseBusiness size={20} />
            </div>
            <div className="text-slate-600">Active Applications</div>
            <div className="text-lg">5</div>
          </div>
          <div className="bg-green-100 h-fit py-1 px-2 text-green-700 rounded-lg text-xs">
            +2
          </div>
        </div>
        <div className="flex justify-between bg-white p-4 rounded-lg border border-slate-300">
          <div className="flex flex-col gap-4">
            <div className="text-purple-500 bg-purple-100 w-fit px-1 lg:px-2 py-2 lg:py-3 rounded-lg">
              <Bookmark size={20} />
            </div>
            <div className="text-slate-600">Saved Jobs</div>
            <div className="text-lg">8</div>
          </div>
          <div className="bg-red-100 h-fit py-1 px-2 text-red-700 rounded-lg text-xs">
            -1
          </div>
        </div>
        <div className="flex justify-between bg-white p-4 rounded-lg border border-slate-300">
          <div className="flex flex-col gap-4">
            <div className="text-pink-500 bg-pink-100 w-fit px-1 lg:px-2 py-2 lg:py-3 rounded-lg">
              <Mail size={20} />
            </div>
            <div className="text-slate-600">New Messages</div>
            <div className="text-lg">3</div>
          </div>
          <div className="bg-slate-100 h-fit py-1 px-2 text-slate-700 rounded-lg text-xs">
            0
          </div>
        </div>
      </div>
      <div className="flex sm:flex-row flex-col gap-4 lg:gap-8">
        <div className="flex flex-col flex-3/4 gap-2 lg:gap-4 h-[420px]">
          <div className="flex justify-between">
            <div>Recommended for You</div>
            <button className="text-sm cursor-pointer text-blue-500">
              View all
            </button>
          </div>
          <div className="flex flex-col gap-2 lg:gap-4">
            {listdata.map(
              (item, index) =>
                index < 2 && (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-lg border border-slate-300 flex gap-4"
                  >
                    <div className="bg-slate-100 h-fit p-2 rounded-lg">
                      <Heart />
                    </div>
                    <div className="w-full">
                      <div>
                        <div className="flex justify-between">
                          <div className="">{item.title}</div>
                          <Bookmark
                            size={20}
                            className="text-slate-400 cursor-pointer"
                          />
                        </div>
                        <div className="flex gap-2 text-slate-600 text-xs lg:text-sm">
                          <div>{item.name} •</div>
                          <div>{item.location}</div>
                        </div>
                      </div>
                      <div className="flex gap-2 text-xs py-2 lg:py-4">
                        <div className="bg-slate-100 px-2 py-1 rounded-sm">
                          {item.category.time}
                        </div>
                        <div className="bg-green-100 text-green-500 px-2 py-1 rounded-sm">
                          {item.category.salary}
                        </div>
                        <div className="bg-slate-100 px-2 py-1 rounded-sm">
                          {item.category.level}
                        </div>
                      </div>
                      <div className="text-slate-200 pb-4">
                        <hr />
                      </div>
                      <div className="flex justify-between">
                        <div className="text-slate-400 text-xs">
                          {item.posttime}
                        </div>
                        <div className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg text-sm">
                          Apply Now
                        </div>
                      </div>
                    </div>
                  </div>
                ),
            )}
          </div>
        </div>
        <div className="flex-1/4 flex flex-col gap-4">
          <div className="bg-white p-4 rounded-lg">
            <div className="flex justify-between">
              <div>Profile Completeness</div>
              <div className="text-blue-500">75%</div>
            </div>
            <div className="my-2 relative bg-slate-200 h-2 rounded-full">
              <div className="absolute bg-blue-500 h-2 w-3/4 rounded-full"></div>
            </div>
            <div className="text-slate-600 text-sm">
              You're doing great! Add your {``}{" "}
              <span className="text-black">Resume</span> to reach 100%
              optimization.
            </div>
            <div className="cursor-pointer border text-center border-slate-300 rounded-lg py-1 text-sm mt-4">
              Complete Profile
            </div>
          </div>
          <div className="">
            <img
              className="h-30 md:h-50 w-full rounded-lg"
              src="https://static.vecteezy.com/system/resources/thumbnails/031/623/230/small_2x/background-for-productgraphy-ai-generated-photo.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
