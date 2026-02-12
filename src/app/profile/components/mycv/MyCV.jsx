import { useCVInfinite, useDeleteIDCV, useGetAllCV, useSetDefaultCV } from "@/hooks/useUserCV";
import {
  setOpenModalViewCV,
  setOpenModalEditCV,
} from "@/store/slices/configSlice";
import { Eye, IdCard, Mail, Pen, Phone, User, X } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ModalViewCV from "./ModalViewCV";
import ModalEditCV from "./edit/ModalEditCV";
import axiosPrivate from "@/lib/axios.private";

const MyCV = () => {
  const dispatch = useDispatch();
  const [id, setId] = useState("");
  const { isOpenModalViewCV, isOpenModalEditCV } = useSelector(
    (state) => state.config,
  );
  const {
    data: usercvData,
    isLoading: usercvLoading,
    error: usercvError,
  } = useGetAllCV();

  const deleteCV = useDeleteIDCV();

  const { mutate: setDefaultCV, isPending } = useSetDefaultCV();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isLoading,
    error,
  } = useCVInfinite();

  if (isLoading) {
    return <div>Loading cv...</div>;
  }

  if (error) {
    return <div>Error loading cv</div>;
  }

  const handleDelete = (id) => {
    const ok = window.confirm("Delete CV?");
    if (!ok) return;

    deleteCV.mutate(id, {
      onSuccess: () => {
        alert("Delete CV success");
      },
      onError: () => {
        alert("Delete CV fail");
      },
    });
  };

  const allCV = data?.pages.flatMap((page) => page.data) || [];

  // console.log('datatesdt' , data)
  return (
    // <div className="bg-gray-50 h-full p-8 flex flex-col gap-8 relative">
    //   <div className="flex flex-col gap-4">
    //     <div className="flex justify-between ">
    //       <div className="text-xl font-bold">My CV</div>
    //       <Link
    //         href="/cv"
    //         className="cursor-pointer px-4 py-2 text-xs sm:text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
    //       >
    //         Create CV
    //       </Link>
    //     </div>

    //       <div className="bg-gray-100 h-full rounded-lg p-4 overflow-y-auto">
    //         {/* {usercvData?.data?.map((item) => (
    //           <div
    //             key={item.id}
    //             onClick={() => {}}
    //             className="bg-white rounded-xl justify-between flex p-4"
    //           >
    //             <div className="flex items-center gap-8">
    //             <div className="bg-slate-300 p-2 rounded-full">
    //               <User size={46}/>
    //             </div>
    //             <div className="space-y-2">
    //               <div className="font-semibold flex gap-2">
    //                 <IdCard />
    //                 {item.title}
    //               </div>
    //               <div className="flex gap-2">
    //                 <Mail />
    //                 {item.email}
    //               </div>
    //               <div className="flex gap-2">
    //                 <Phone />
    //                 {item.phone}
    //               </div>
    //             </div>
    //             </div>
    //             <div className="flex gap-4 items-center">
    //               <button
    //               onClick={() => {dispatch(setOpenModalViewCV()) , setId(item.id)}}
    //               className="bg-amber-100 px-4 py-2 rounded-lg cursor-pointer">
    //                 <Eye />
    //               </button>
    //               <button
    //               onClick={() => {dispatch(setOpenModalEditCV()) , setId(item.id)}}
    //               className="bg-red-100 px-4 py-2 rounded-lg cursor-pointer">
    //                 <Pen />
    //               </button>
    //               <button
    //               onClick={() => handleDelete(item.id)}
    //               className="bg-red-400 px-4 py-2 rounded-lg cursor-pointer">
    //                 <X />
    //               </button>
    //             </div>
    //           </div>
    //         ))} */}
    //       </div>
    //   </div>
    //   <div>{isOpenModalViewCV && <ModalViewCV id = {id}/>}</div>
    //   <div>{isOpenModalEditCV && <ModalEditCV id = {id}/>}</div>
    // </div>
    <div className="bg-gray-50 h-full p-8 flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="text-xl font-bold">My CV</div>
      </div>
      <div className="bg-gray-100 flex-1 flex flex-col gap-4 rounded-lg p-4 overflow-y-auto">
        {allCV?.map((item) => (
          <div
            key={item.id}
            onClick={() => {}}
            className="bg-white rounded-xl justify-between flex p-4"
          >
            <div className="flex items-center gap-8">
              <div className="bg-slate-300 p-2 rounded-full">
                <User size={46} />
              </div>
              <div className="space-y-2">
                <div className="font-semibold flex gap-2">
                  <IdCard />
                  {item.title}
                </div>
                <div className="flex gap-2">
                  <Mail />
                  {item.email}
                </div>
                <div className="flex gap-2">
                  <Phone />
                  {item.phone}
                </div>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setDefaultCV(item.id)}
                disabled={isPending}
                className={`px-4 py-2 rounded-lg cursor-pointer 
                 ${item.isDefault ? "bg-green-500 text-white" : "bg-blue-100"}
                `}
              >
                {item.isDefault ? "Default" : "Set Default"}
              </button>

              <button
                onClick={() => {
                  (dispatch(setOpenModalViewCV()), setId(item.id));
                }}
                className="bg-amber-100 px-4 py-2 rounded-lg cursor-pointer"
              >
                <Eye />
              </button>
              <button
                onClick={() => {
                  (dispatch(setOpenModalEditCV()), setId(item.id));
                }}
                className="bg-red-100 px-4 py-2 rounded-lg cursor-pointer"
              >
                <Pen />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-400 px-4 py-2 rounded-lg cursor-pointer"
              >
                <X />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div>{isOpenModalViewCV && <ModalViewCV id={id} />}</div>
      <div>{isOpenModalEditCV && <ModalEditCV id={id} />}</div>
    </div>
  );
};

export default MyCV;
