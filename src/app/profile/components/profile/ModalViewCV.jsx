import { setCloseModalViewCV } from "@/store/slices/configSlice";
import { X } from "lucide-react";
import React from "react";
import { useDispatch } from "react-redux";


const ModalViewCV = () => {
  const dispatch = useDispatch()

  return (
    <div className="absolute z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">View CV</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalViewCV());
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ModalViewCV;
