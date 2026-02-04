import { useGetIDCV } from "@/hooks/useUserCV";
import { useUserProfile } from "@/hooks/useUserProfile";
import { setCloseModalEditCV } from "@/store/slices/configSlice";
import {
  Building,
  ChessQueen,
  CircleDollarSign,
  Pen,
  User,
  X,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useUpdateIDCV } from "@/hooks/useUserCV";
import React, { useEffect, useState } from "react";

const ModalEditCV = ({ id }) => {
  const dispatch = useDispatch();
  const {
    data: usercvData,
    isLoading: usercvLoading,
    error: usercvError,
  } = useGetIDCV(id);

  const updateCV = useUpdateIDCV();

  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useUserProfile();
  const [form, setForm] = useState({
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (usercvData?.data) {
      setForm({
        email: usercvData.data.email || "",
        phone: usercvData.data.phone || "",
      });
    }
  }, [usercvData]);

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const handleConfirm = () => {
  updateCV.mutate(
    {
      id,
      data: {
        email: form.email,
        phone: form.phone,
      },
    },
    {
      onSuccess: () => {
        alert("แก้ไข Email / Phone สำเร็จ");
        dispatch(setCloseModalEditCV());
      },
      onError: () => {
        alert("แก้ไขไม่สำเร็จ");
      },
    }
  );
};


  console.log("cvder", usercvData);
  return (
    <div className="absolute py-2 z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white h-full w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Edit CV</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalEditCV());
            }}
          />
        </div>
        <div className="overflow-y-auto">
          <div className="bg-blue-50 p-4 rounded-t-lg flex gap-4 items-center">
            <div className="bg-slate-400 w-fit p-4 rounded-full">
              <User />
            </div>
            <div className="flex flex-col gap-2">
              <div>
                {userData?.data?.firstName} {userData?.data?.lastName}
              </div>
              <input
                //   name="title"
                value={usercvData?.data?.title}
                //   onChange={(e) => {
                //     updateCV(e.target.name, e.target.value);
                //   }}
                placeholder="e.g. naem"
                className="appearance-none rounded-sm h-8 w-full px-3 py-2 border border-gray-600 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
              <input
                //   name="title"
                value={usercvData?.data?.address}
                //   onChange={(e) => {
                //     updateCV(e.target.name, e.target.value);
                //   }}
                placeholder="e.g. Senior Product Designer"
                className="appearance-none rounded-sm h-8 w-full px-3 py-2 border border-gray-600 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
              {/* <div>{usercvData?.data?.title}</div>
              <div>{usercvData?.data?.address}</div> */}
            </div>
          </div>
          <div className="p-4">
            <div className="font-semibold">About Me</div>
            <div className="flex gap-4">
              <div className="flex-1/2 flex flex-col gap-1">
                <div className="text-slate-400 text-sm">Email Address</div>
                <input
                  //   name="title"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. Senior Product Designer"
                  className="appearance-none rounded-sm h-8 w-full px-3 py-2 border border-gray-400 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {/* <span>{usercvData?.data?.email}</span> */}
              </div>
              <div className="flex-1/2 flex flex-col gap-1">
                <div className="text-slate-400 text-sm">Phone</div>
                <input
                  //   name="title"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. Senior Product Designer"
                  className="appearance-none rounded-sm h-8 w-full px-3 py-2 border border-gray-400 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {/* <span>{usercvData?.data?.phone}</span> */}
              </div>
            </div>
            <div className="py-4">
              <div className="text-slate-400 text-sm pb-1">
                Professional Summary
              </div>
              <textarea
                // name="summary"
                value={usercvData?.data?.summary}
                // onChange={(e) => {
                //   updateCV(e.target.name, e.target.value);
                // }}
                placeholder="Tell us a little bit about yourself..."
                className="h-20 appearance-none bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              ></textarea>
              {/* <span>{usercvData?.data?.summary}</span> */}
            </div>
          </div>
          <div className="text-slate-400">
            <hr />
          </div>

          <div className="p-4">
            <div className="flex justify-between pb-4">
              <div className="text-sm font-semibold">Work Experience</div>
              <Pen size={14} className="text-blue-500 cursor-pointer" />
            </div>
            <div className="flex flex-wrap gap-4">
              {usercvData?.data?.experience?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 border px-4 py-2 rounded-lg border-slate-200 w-full"
                >
                  <div className="bg-slate-100 p-3 rounded-lg">
                    <Building />
                  </div>
                  <div>
                    <div className="text-sm">{item.jobTitle}</div>
                    <div className="text-slate-600 text-xs">
                      {item.company} • {item.employment}
                    </div>
                    <div className="text-slate-600 text-xs">
                      {formatDate(item.startDate)} -{" "}
                      {item.current ? "Present" : formatDate(item.endDate)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-slate-400">
            <hr />
          </div>

          <div className="flex gap-4 p-4">
            <div className="flex-1/2 space-y-2">
              <div>
                <div className="flex justify-between pb-4">
                  <div className="text-sm font-semibold">Skills</div>
                  <Pen size={14} className="text-blue-500 cursor-pointer" />
                </div>
                <div className="text-[10px] sm:text-xs flex flex-wrap gap-2">
                  {usercvData?.data?.skills?.map((item, index) => (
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
                {usercvData?.data?.languages?.map((item, index) => (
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
            <div className="flex-1/2">
              <div className="flex justify-between pb-4">
                <div className="text-sm font-semibold">Education</div>
                <Pen size={14} className="text-blue-500 cursor-pointer" />
              </div>
              <div>
                {usercvData?.data?.education?.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col lg:flex-row gap-4 mb-4 items-center border px-4 py-2 rounded-lg border-slate-200 text-sm"
                  >
                    <div className="bg-slate-100 p-3 rounded-lg">
                      <ChessQueen size={16} />
                    </div>
                    <div>
                      <div>{item.school}</div>
                      <div className="text-slate-600 text-xs">
                        {item.degree}
                      </div>
                      <div className="text-slate-600 text-xs">
                        {item.fieldOfStudy}
                      </div>
                      <div className="text-slate-600 text-xs">
                        {formatDate(item.startDate)} -{" "}
                        {item.current ? "Present" : formatDate(item.endDate)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-slate-400">
            <hr />
          </div>

          <div className="flex flex-col bg-blue-50 p-8 gap-4 border-b-1 border-x-1 border-slate-200 rounded-b-lg">
            <div className="flex justify-between">
              <div className="text-sm font-semibold">Job Preferences</div>
            </div>
            <div className="flex flex-wrap gap-8 text-sm">
              <div className="flex gap-2 items-center">
                <div className="text-slate-600">
                  <CircleDollarSign size={18} />
                </div>
                <div className="text-slate-600 flex items-center">
                  Desired Salary: {``}
                  <input
                    value={usercvData?.data?.salaryExpectation?.min}
                    placeholder="e.g. 2000"
                    className="appearance-none w-1/5 rounded-sm h-8 px-3 py-2 border border-gray-400 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                  {``} <div className="px-2"> - </div> {``}
                  <input
                    value={usercvData?.data?.salaryExpectation?.max}
                    placeholder="e.g. 3000"
                    className="appearance-none w-1/5 rounded-sm h-8 px-3 py-2 border border-gray-400 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                  {``} <div className="px-2"> / </div> {``}
                  <div className="flex gap-2 items-center text-slate-600">
                    <select
                      // name="period"
                      value={usercvData?.data?.salaryExpectation?.period}
                      // onChange={handleChange}
                      className="text-xs border rounded px-2 py-1"
                    >
                      <option value="month">per month</option>
                      <option value="year">per year</option>
                    </select>
                  </div>
                  {/* <span className="text-black">${usercvData?.data?.salary?.min} - ${usercvData?.data?.salary?.max} / {usercvData?.data?.salary?.period}</span> */}
                </div>
              </div>
              {/* <div className="flex gap-2 items-center">
                <div className="text-slate-600">
                  <CircleDollarSign size={18} />
                </div>
                <div className="text-slate-600">
                  Work Type: {``}{" "}
                  <span className="text-black">
                    {usercvData?.data?.employment} or{" "}
                    {usercvData?.data?.WorkStyle}
                  </span>
                </div>
              </div> */}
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
        <div className="text-end">
          <button 
          onClick={handleConfirm}
          className="bg-green-300 px-4 py-1 rounded-lg cursor-pointer">
            Comfirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalEditCV;
