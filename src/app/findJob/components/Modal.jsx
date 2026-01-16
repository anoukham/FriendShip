"use client";

import { CheckCircle2, Heart, MapPin, Share2, X } from "lucide-react";
import React from "react";
import { listdata } from "@/app/findJob/components/body/listdata";
import { useSelector, useDispatch } from 'react-redux'
import { setCloseModalFindJobDetail } from "@/store/slices/configSlice";
import Link from "next/link";

const Modal = () => {
  const list = listdata.find((item) => item.id === 1);
  const {isOpenModalFindJobDetail} = useSelector((state) => state.findJob)
  const dispatch = useDispatch()

  return (
    isOpenModalFindJobDetail && (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg p-6 w-4/5 h-4/5 md:w-3/4 md:h-3/4 lg:w-1/2 lg:h-2/3 flex flex-col">
        <div>
          <div onClick={() => {dispatch(setCloseModalFindJobDetail())}} className="flex justify-end">
            <X />
          </div>
          <div className="flex justify-between items-center border-b-1 border-slate-300 pb-4">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="bg-gray-400 py-6 px-4 rounded-lg">Profile</div>
              <div>
                <div className="text-lg md:text-xl font-semibold">{list.title}</div>
                <div className="text-blue-500 text-sm md:text-base flex flex-col md:flex-row gap-2">
                  FriendShip Corp • {``} <span className="text-slate-600 flex items-center gap-2">
                    <MapPin size={18} /> {list.location}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 text-slate-600">
            <Heart />
            <Share2 />
          </div>
          </div>    
        </div>
        <div className="flex-1 overflow-y-auto py-4 md:py-8">
          <div className="flex flex-col sm:flex-row gap-4 text-xs md:text-sm lg:text-base">
            <div className="text-blue-500 w-fit bg-blue-100 px-4 rounded-md border border-slate-300">{list.category.time}</div>
            <div className="text-blue-500 w-fit bg-blue-100 px-4 rounded-md border border-slate-300">{list.category.level}</div>
            <div className="text-green-500 w-fit bg-green-100 px-4 rounded-md border border-slate-300">{list.category.salary}</div>
            <div className="text-slate-600 w-fit bg-slate-100 px-4 rounded-md border border-slate-300">On-site / Hybrid</div>
          </div>
          <div>
            <div className="font-semibold text-base md:text-lg pb-2 pt-4 md:pt-8">About the Role</div>
            <div className="text-slate-600 text-sm sm:text-base">{list.text}</div>
          </div>
          <div className="font-semibold text-base md:text-lg pb-2 pt-4 md:pt-8">
            Responsibilities
          </div>
          <div className="flex flex-col gap-2 md:text-base text-sm">
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 size={16} className="text-blue-500" />
              <div className="text-slate-600">
                Lead end-to-end design projects for our core employment
                marketplace features.
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-4 md:pt-8">
            <div className="font-semibold text-base md:text-lg pb-2">Benefits & Perks</div>
            <div className="grid sm:grid-cols-2 gap-4 text-sm md:text-base">
              <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg">
                <div className="bg-blue-100 text-blue-500 px-2 py-3 rounded-md">
                  <Heart />
                </div>
                <div>Comprehensive Health</div>
              </div>
              <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg">
                <div className="bg-blue-100 text-blue-500 px-2 py-3 rounded-md">
                  <Heart />
                </div>
                <div>Comprehensive Health</div>
              </div>
              <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg">
                <div className="bg-blue-100 text-blue-500 px-2 py-3 rounded-md">
                  <Heart />
                </div>
                <div>Comprehensive Health</div>
              </div>
              <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-lg">
                <div className="bg-blue-100 text-blue-500 px-2 py-3 rounded-md">
                  <Heart />
                </div>
                <div>Comprehensive Health</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row justify-between border-t-1 pt-8 border-slate-300">
          <div>
            <div className="text-slate-600 text-xs md:text-sm">APPLICATION DEADLINE</div>
            <div className="font-semibold text-xs md:text-sm">November 30, 2023</div>
          </div>
          <div className="flex justify-between sm:justify-start gap-4"> 
            <Link href="/detailWork" className="border px-2 py-2 sm:px-4 text-sm md:text-base rounded-lg">View Details</Link>
            <button className="bg-blue-500 px-4 text-sm md:text-base text-white sm:px-8 rounded-lg">Apply Now ￫</button>
          </div>
        </div>
      </div>
    </div>
    )
  );
};

export default Modal;
