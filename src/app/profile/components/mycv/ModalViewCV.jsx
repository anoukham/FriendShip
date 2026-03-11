import { useGetCV, useGetIDCV } from "@/hooks/useUserCV";
import { setCloseModalViewCV } from "@/store/slices/configSlice";
import {
  Building,
  ChessQueen,
  CircleDollarSign,
  LockKeyhole,
  Pen,
  User,
  X,
} from "lucide-react";
import React from "react";
import { useDispatch } from "react-redux";

const ModalViewCV = ({ id }) => {
  const dispatch = useDispatch();
  const {
    data: usercvData,
    isLoading: usercvLoading,
    error: usercvError,
  } = useGetIDCV(id);


  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  console.log("datacv123", usercvData);
  return (
    <div className="absolute py-2 z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white h-full w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">View CV</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalViewCV());
            }}
          />
        </div>
        <div className="overflow-y-auto">
          <div className="bg-blue-100 p-4 rounded-t-lg flex gap-4">
            <div className="bg-slate-400 w-fit p-4 rounded-full">
              <User />
            </div>
            <div>
              <div></div>
              <div>{usercvData?.data?.title}</div>
              <div>{usercvData?.data?.address}</div>
            </div>
          </div>
          <div className="p-4 space-y-2">
            <div className="font-semibold">About Me</div>
            <div className="flex gap-4">
              <div className="flex-1/2">
                <div className="text-slate-400 text-sm">Email Address</div>
                <span>{usercvData?.data?.email}</span>
              </div>
              <div className="flex-1/2">
                <div className="text-slate-400 text-sm">Phone</div>
                <span>{usercvData?.data?.phone}</span>
              </div>
            </div>
            <div>
              <div className="text-slate-400 text-sm">Professional Summary</div>
              <span>{usercvData?.data?.summary}</span>
            </div>
          </div>
          
          <div className="text-slate-400">
            <hr />
          </div>


          <div className="p-4 space-y-2">
            <div>Work Experience</div>
            <div className="flex flex-wrap gap-4">
              {usercvData?.data?.experience?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center w-full gap-4 border px-4 py-2 rounded-lg border-slate-200"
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

          <div className="flex p-4">
            <div className="flex-1/2 space-y-2">
              <div className="space-y-2">
                <div>Skills</div>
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
            <div className="flex-1/2 space-y-2">
              <div>Education</div>
              <div>
                {usercvData?.data?.education?.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col mb-2 lg:flex-row gap-4 items-center border px-4 py-2 rounded-lg border-slate-200"
                  >
                    <div className="bg-slate-100 p-3 rounded-lg">
                      <ChessQueen />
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
              
          <div className="flex flex-col bg-blue-50/40 p-8 gap-4 border-b-1 border-x-1 border-slate-200 rounded-b-lg">
                  <div className="flex justify-between">
                    <div>Job Preferences</div>
                  </div>
                  <div className="flex flex-wrap gap-8 text-sm">
                    <div className="flex gap-2 items-center">
                      <div className="text-slate-600">
                        <CircleDollarSign size={18} />
                      </div>
                      <div className="text-slate-600">
                        Desired Salary: {``}{" "}
                        <span className="text-black">${usercvData?.data?.salaryExpectation?.min} - ${usercvData?.data?.salaryExpectation?.max} / {usercvData?.data?.salaryExpectation?.period}</span>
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
                        Availability: {``} <span className="text-black">Immediate</span>
                      </div>
                    </div>
                  </div>
                </div>
        </div>
      </div>
    </div>
  );
};

export default ModalViewCV;
