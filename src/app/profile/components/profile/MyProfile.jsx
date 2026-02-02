"use client";

import React, { useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "@/lib/actions/profileAction";
import { Pen } from "lucide-react";
import ModalEditProfile from "./ModalEditProfile";
import { setOpenModalEditProfile, setOpenModalViewCV, setOpenModalCreateCV } from "@/store/slices/configSlice";
import ModalViewCV from "./ModalViewCV";
import { fetchCV } from "@/lib/actions/cvAction";
import ModalCreateCV from "./ModalCreateCV";
import { useUserProfile } from "@/hooks/useUserProfile";


const MyProfile = ({ setSelectMenu }) => {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state);
  const { isOpenModalEditProfile, isOpenModalViewCV, isOpenModalCreateCV } = useSelector((state) => state.config);

  useEffect(() => {
    // dispatch(fetchProfile());
    // dispatch(fetchCV());
  }, []);

  const { data: userData, isLoading: userLoading, error: userError } = useUserProfile();

  
  return (
    <div className="bg-gray-200 min-h-full md:h-full p-4 relative">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">👤 Profile</h1>
          <div className="flex gap-4 flex-wrap text-sm sm:text-base">
            <Link href="/cv" className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                Create CV
              </Link>
            {/* <button  
            onClick={() => dispatch(setOpenModalCreateCV())}
            className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                Create CV
              </button> */}
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {/* User Info Card */}
        <div className="flex-1/2 bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between pb-4">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
              Account Information
            </h2>
            <div className="text-blue-500 cursor-pointer">
              <Pen
                size={18}
                onClick={() => {
                  dispatch(setOpenModalEditProfile());
                }}
              />
            </div>
          </div>
          <div className="sm:flex">
            <div className="space-y-3 flex-1/2">
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">Email:</span>
                <span className="font-medium">{userData?.data?.email || "null"}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">Name:</span>
                <span className="font-medium">
                  {userData?.data.firstName || "null"} {userData?.data?.lastName || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">Gender:</span>
                <span className="font-medium">{userData?.data?.gender || "null"}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">User ID:</span>
                <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.id || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">Phone:</span>
                <span className="font-mono text-sm">
                  <span>
                    {userData?.data?.phone?.nationCode || "null"}{" "}
                    {userData?.data?.phone?.phoneNumber || "null"}
                  </span>
                  <span>
                    {userData?.data?.phone2?.nationCode} {userData?.data?.phone2?.phoneNumber}
                  </span>
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">wallet:</span>
                <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.walletBalance || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">website:</span>
                <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.website || "null"}
                </span>
              </div>
            </div>
            <div className="space-y-3 flex-1/2">
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">Address:</span>
                <span className="font-medium">
                  {userData?.data?.address || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">districtName:</span>
                <span className="font-medium">
                  {userData?.data?.districtName || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">cityName:</span>
                <span className="font-medium">
                  {userData?.data?.cityCode || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">provinceName:</span>
                <span className="font-medium">
                  {userData?.data?.provinceCode || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">desiredSalary:</span>
                <span className="font-medium">
                  {userData?.data?.desiredSalary || "null"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">kycStatus:</span>
                <span className="font-medium bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.kycStatus || "null"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Session Debug (Development Only) */}
        {/* <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            🔧 Debug Session (Dev Only)
          </h2>
          <pre className="text-green-400 text-sm overflow-auto">
            {JSON.stringify(session, null, 2)}
          </pre>
        </div> */}

        {/* Navigation */}
        <div className="flex-1/2 flex gap-8">
        <div className="bg-white w-fit rounded-lg shadow-md p-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">View CV</h2>
          <button
              onClick={() => {
                  dispatch(setOpenModalViewCV());
                }}
              className="cursor-pointer px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              📋 CV
            </button>
        </div>
        <div className="bg-white w-fit rounded-lg shadow-md p-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
            Other Protected Pages
          </h2>
          <div className="flex gap-4 flex-wrap text-sm sm:text-base">
            <button
              onClick={() => setSelectMenu("Saved Jobs")}
              className="cursor-pointer px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              ❤️ SavedJob
            </button>
            <button
              onClick={() => setSelectMenu("Requests")}
              className="cursor-pointer px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              📋 Request
            </button>
            <Link
              href="/"
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
            >
              🏠 Home
            </Link>
          </div>
          </div>
        </div>
      </div>
      {/* <div>{isOpenModalCreateCV && <ModalCreateCV />}</div> */}
      <div>{isOpenModalViewCV && <ModalViewCV />}</div>
      <div>{isOpenModalEditProfile && <ModalEditProfile />}</div>
    </div>
  );
};

export default MyProfile;
