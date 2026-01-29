"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNewDetail } from "@/store/slices/blogSlice";
import { User, X } from "lucide-react";
import { setCloseModalBlogDetail } from "@/store/slices/configSlice";

const ModalDetail = () => {
  const dispatch = useDispatch();
  const { newDetail, loading, categories } = useSelector(
    (state) => state.NewsCategoriesSlice,
  );

  if (loading) return <div>Loading...</div>;
  if (!newDetail) return null;

  const cat = categories.find((c) => c.code === newDetail.categoryCode);

  console.log("test-1", cat);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-3/4 md:w-2/4 h-fit rounded-lg shadow-lg p-6">
        <div
          onClick={() => {
            dispatch(setCloseModalBlogDetail());
          }}
          className="flex justify-end"
        >
          <X />
        </div>
        <div className="sm:py-4 py-2">
          <img
            className="rounded-xl w-full sm:h-60"
            src="https://tse4.mm.bing.net/th/id/OIP.x7VmAb2DUWIrmgh5u2jgZwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt=""
          />
        </div>
        <div className="flex justify-between items-center pb-2">
          <div
            className={`text-xs px-2 rounded-sm ${
              cat.name === "Business"
                ? "bg-green-100 text-green-600"
                : cat.name === "Company Events"
                  ? "bg-blue-100 text-blue-600"
                  : cat.name === "Technology"
                    ? "bg-red-100 text-red-600"
                    : cat.name === "Career Advice"
                      ? "bg-purple-100 text-purple-600"
                      : cat.name === "Market Trends"
                        ? "bg-orange-100 text-orange-600"
                        : "bg-pink-100 text-pink-600"
            }`}
          >
            {cat.name}
          </div>
          <div className="text-xs text-slate-600">
            {" "}
            {new Date(newDetail.created).toLocaleString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
        <h1 className="sm:text-xl font-bold">{newDetail.name}</h1>
        <p className="text-sm">{newDetail.title}</p>
        <p className="mt-4 text-xs sm:text-sm text-slate-600">{newDetail.description}</p>
        <p className="mt-4 text-xs sm:text-sm text-slate-600">{newDetail.brief}</p>
        <hr className="text-slate-300 my-4" />
        <div className="flex items-center gap-4">
          <div className="bg-amber-200 rounded-full p-1">
            <User className="w-3 h-3 sm:w-8 sm:h-8 text-slate-400" />
          </div>
          <div>
            <div className="text-sm">{newDetail.name}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetail;
