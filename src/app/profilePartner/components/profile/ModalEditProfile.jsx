import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { setCloseModalEditProfile } from "@/store/slices/configSlice";
import { useDispatch, useSelector } from "react-redux";

const ModalEditProfile = () => {
  const dispatch = useDispatch();

  return (
    <div className="absolute z-10 inset-0 items-center py-4 justify-center bg-black/40 flex">
      <div className="bg-white w-2/3 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Edit Profile</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalEditProfile());
            }}
          />
        </div>

        <div className="flex flex-col flex-1 gap-8 overflow-y-auto">
          <div className="grid grid-cols-2 gap-8 px-4 ">
            <div className="flex flex-col gap-2">
              <span>firstName</span>
              <input
                name="firstName"
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>Address</span>
              <input
                name="firstName"
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>Phone</span>
              <input
                name="firstName"
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>firstName</span>
              <input
                name="firstName"
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div>Description</div>
              <textarea
                placeholder="Tell us a little bit about yourself..."
                className="h-30 appearance-none bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalEditProfile;
