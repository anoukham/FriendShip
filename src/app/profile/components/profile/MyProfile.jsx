"use client";

import React, { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "@/lib/actions/profileAction";
import {
  Building,
  ChessQueen,
  CircleDollarSign,
  Eye,
  Pen,
  User,
} from "lucide-react";
import ModalEditProfile from "./ModalEditProfile";
import {
  setOpenModalEditProfile,
  setOpenModalViewCV,
  setOpenModalCreateCV,
  setOpenModaleKYC,
} from "@/store/slices/configSlice";
import ModalViewCV from "../mycv/ModalViewCV";
import { fetchCV } from "@/lib/actions/cvAction";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useGetDefaultCV } from "@/hooks/useUserCV";
import ModaleKYC from "./ModaleKYC";
import { useGeteKYC } from "@/hooks/useUsereKYC";

const MyProfile = ({ setSelectMenu }) => {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();
  const [id, setId] = useState("");
  const { profile } = useSelector((state) => state);
  const { isOpenModalEditProfile, isOpenModalViewCV, isOpenModaleKYC } =
    useSelector((state) => state.config);

  useEffect(() => {
    // dispatch(fetchProfile());
    // dispatch(fetchCV());
  }, []);

  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useUserProfile();

  const {
    data: cvData,
    isLoading: cvLoading,
    error: cvError,
  } = useGetDefaultCV();
  const defaultCV = cvData?.data?.find((cv) => cv.isDefault === true);

  const {
        data: eKYCData,
        isLoading: eKYCLoading,
        error: eKYCError,
      } = useGeteKYC();
  
  
    if (eKYCLoading) {
      return <div>Loading...</div>;
    }
  
    if (eKYCError) {
      return <div>Error loading CV</div>;
    }
  
    if (!eKYCData?.data) {
      return null;
    }

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  // console.log('data', defaultCV)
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
              <div className="flex gap-4 items-center">
                <span>eKYC Status:</span>
                <div className={`
                  ${eKYCData?.data?.kycStatus === "REJECTED"
                  ? 'text-red-500'
                  :eKYCData?.data?.kycStatus === "PENDING"
                  ? 'text-amber-500'
                  :eKYCData?.data?.kycStatus === "UNVERIFIED"
                  ? 'text-green-500'
                  : 'text-slate-500'
                }
                  `}>{eKYCData?.data?.kycStatus}</div>
              </div>
            <button
              onClick={() => dispatch(setOpenModaleKYC())}
              className={`cursor-pointer px-4 py-2 text-xs sm:text-sm bg-blue-400 text-white rounded-lg hover:bg-blue-600 transition
                ${eKYCData?.data?.kycStatus === "NULL"
                  ? 'block'
                  : 'hidden '}
                `}
            >
              eKYC
            </button>

            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* User Info Card */}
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
            <div className="sm:flex">
              <div className="space-y-3 flex-1/2">
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">Email:</span>
                  <span className="font-medium">
                    {userData?.data?.email || "null"}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">Name:</span>
                  <span className="font-medium">
                    {userData?.data.firstName || "null"}{" "}
                    {userData?.data?.lastName || "null"}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">Gender:</span>
                  <span className="font-medium">
                    {userData?.data?.gender || "null"}
                  </span>
                </div>
                {/* <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">User ID:</span>
                <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.id || "null"}
                </span>
              </div> */}
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">dateOfBirth:</span>
                  <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                    {userData?.data?.birthday || "null"}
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
                      {userData?.data?.phone2?.nationCode}{" "}
                      {userData?.data?.phone2?.phoneNumber}
                    </span>
                  </span>
                </div>
                {/* <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">wallet:</span>
                <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.walletBalance || "null"}
                </span>
              </div> */}
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">skills:</span>
                  <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                    {userData?.data?.skills || "null"}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">educationLevel:</span>
                  <span className="font-mono text-sm bg-gray-100 w-fit px-2 py-1 rounded">
                    {userData?.data?.educationLevel || "null"}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-center">
                  <span className="w-32 text-gray-500">Address:</span>
                  <span className="font-medium">
                    {userData?.data?.address || "null"}
                  </span>
                </div>
              </div>
              {/* <div className="space-y-3 flex-1/2">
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
                <span className="w-32 text-gray-500">experienceYears:</span>
                <span className="font-medium">
                  {userData?.data?.experienceYears || "null"}
                </span>
              </div> */}
              {/* <div className="flex flex-col md:flex-row md:items-center">
                <span className="w-32 text-gray-500">kycStatus:</span>
                <span className="font-medium bg-gray-100 w-fit px-2 py-1 rounded">
                  {userData?.data?.kycStatus || "null"}
                </span>
              </div> */}
              {/* </div> */}
            </div>
          </div>

          {/* Resume */}

          <div className="overflow-y-auto bg-white rounded-lg shadow-lg flex-1/2">
            <div className="bg-blue-100 p-4 rounded-t-lg flex justify-between">
              <div className="flex gap-4">
                <div className="bg-slate-400 w-fit p-4 rounded-full">
                  <User />
                </div>
                <div>
                  <div></div>
                  <div>{defaultCV?.title}</div>
                  <div>{defaultCV?.address}</div>
                </div>
              </div>
              <div className="flex gap-4 text-blue-500">
                <div
                  onClick={() => {
                    (dispatch(setOpenModalViewCV()), setId(defaultCV?.id));
                  }}
                  className="cursor-pointer"
                >
                  <Eye size={18} />
                </div>
                <div
                  onClick={() => setSelectMenu("My CV")}
                  className="cursor-pointer"
                >
                  <Pen size={16} />
                </div>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <div className="font-semibold">About Me</div>
              <div className="flex gap-4">
                <div className="flex-1/2">
                  <div className="text-slate-400 text-sm">Email Address</div>
                  <span>{defaultCV?.email}</span>
                </div>
                <div className="flex-1/2">
                  <div className="text-slate-400 text-sm">Phone</div>
                  <span>{defaultCV?.phone}</span>
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-sm">
                  Professional Summary
                </div>
                <span>{defaultCV?.summary}</span>
              </div>
            </div>


            <div className="text-slate-400">
              <hr />
            </div>

            <div className="flex p-4">
              <div className="flex-1/2 space-y-2">
                <div className="space-y-2">
                  <div>Skills</div>
                  <div className="text-[10px] sm:text-xs flex flex-wrap gap-2">
                    {defaultCV?.skills?.map((item, index) => (
                      <div
                        key={index}
                        className="text-blue-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100"
                      >
                        {item.name} {``}{" "}
                        <span className="pl-2 text-blue-900">{item.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-[10px] sm:text-xs flex flex-wrap gap-2">
                  {defaultCV?.languages?.map((item, index) => (
                    <div
                      key={index}
                      className="text-blue-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100"
                    >
                      {item.name} {``}{" "}
                      <span className="pl-2 text-blue-900">{item.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            
            </div>

            <div className="text-slate-400">
              <hr />
            </div>

            <div className="flex flex-col bg-blue-50/40 p-8 gap-4 border-b-1 border-x-1 border-slate-200 rounded-b-lg">
              <div className="flex justify-between">
                <div>Job Preferences</div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex gap-2 items-center">
                  <div className="text-slate-600">
                    <CircleDollarSign size={18} />
                  </div>
                  <div className="text-slate-600">
                    Desired Salary: {``}{" "}
                    <span className="text-black">
                      ${defaultCV?.salaryExpectation?.min} - $
                      {defaultCV?.salaryExpectation?.max} /{" "}
                      {defaultCV?.salaryExpectation?.period}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-slate-600">
                    <CircleDollarSign size={18} />
                  </div>
                  {/* <div className="text-slate-600">
                        Work Type: {``}{" "}
                        <span className="text-black">{usercvData?.data?.employment} or {usercvData?.data?.WorkStyle}</span>
                      </div> */}
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-slate-600">
                    <CircleDollarSign size={18} />
                  </div>
                  <div className="text-slate-600">
                    Availability: {``}{" "}
                    <span className="text-black">Immediate</span>
                  </div>
                </div>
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
        {/* <div className="flex-1/2 flex gap-8"> */}
        {/* <div className="bg-white w-fit rounded-lg shadow-md p-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">View CV</h2>
          <button
              onClick={() => {
                  dispatch(setOpenModalViewCV());
                }}
              className="cursor-pointer px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              📋 CV
            </button>
        </div>  */}
        {/* <div className="bg-white w-fit rounded-lg shadow-md p-6">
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
          </div> */}
        {/* </div> */}
      </div>
      <div>{isOpenModaleKYC && <ModaleKYC /> }</div>
      <div>{isOpenModalEditProfile && <ModalEditProfile />}</div>
      <div>{isOpenModalViewCV && <ModalViewCV id={id} />}</div>
    </div>
  );
};

export default MyProfile;
