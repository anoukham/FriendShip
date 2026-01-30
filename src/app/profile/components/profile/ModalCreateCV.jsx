import { X } from 'lucide-react';
import React from 'react'
import { setCloseModalCreateCV } from "@/store/slices/configSlice";
import { useDispatch } from "react-redux";

const ModalCreateCV = () => {
    const dispatch = useDispatch()

  return (
    <div className="absolute z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">View CV</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalCreateCV());
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-8 px-4">
            <div className="flex flex-col gap-2">
              <span>title</span>
              <input
                name="role"
               
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="role"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>education</span>
              <input
                name="firstName"
               
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
        </div>
      </div>
    </div>
  )
}

export default ModalCreateCV
