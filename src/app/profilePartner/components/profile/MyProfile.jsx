"use client";

import React, { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { Pen } from "lucide-react";
import { useUserPartnerProfile } from "@/hooks/usePartnerUser";
import ModalEditProfile from "./ModalEditProfile";

const MyProfile = ({ setSelectMenu }) => {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();

  const {
        data: userData,
        isLoading: userLoading,
        error: userError,
      } = useUserPartnerProfile();
    
      if (userLoading) {
        return <div>Loading profile...</div>;
      }
    
      if (userError) {
        return <div>Error loading profile</div>;
      }

  console.log('data', userData)
  return (
    <div className="bg-gray-200 min-h-full md:h-full p-4 relative">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">👤 Profile</h1>
          <div className="flex gap-4 flex-wrap text-sm sm:text-base items-center">
            {/* <Link href="/cv" className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                Create CV
              </Link> */}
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
      <div className="flex gap-8">
        <div className="flex-1/2 h-fit bg-white rounded-lg shadow-md p-6">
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
          <div className="space-y-3">
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                  <span className="text-gray-500">Name:</span>
                  <span className="font-medium">
                    {userData?.data?.name || "null"}
                  </span>
                </div>
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                  <span className="text-gray-500">Phone:</span>
                  <div className="font-mono text-sm">
                    <span>
                      {userData?.data?.phone?.nationCode || "null"}{" "}
                      {userData?.data?.phone?.phoneNumber || "null"}
                    </span>
                  </div>
                </div>
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                  <span className="text-gray-500">Address:</span>
                  <span className="font-medium">
                    {userData?.data?.address || "null"}
                  </span>
                </div>
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                  <span className="text-gray-500">Website:</span>
                  <span className="font-medium">
                    {userData?.data?.website || "null"}
                  </span>
                </div>
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                  <span className="text-gray-500">Description:</span>
                  <span className="font-medium">
                    {userData?.data?.description || "null"}
                  </span>
                </div>
          </div>
        </div>
        <div className="flex-1/2 h-fit bg-white rounded-lg shadow-md p-6"></div>
      </div>

      <ModalEditProfile />
    </div>
  );
};

export default MyProfile;
