import { Atom, CirclePlus, Crown, GlobeLock } from "lucide-react";
import React, { useState } from "react";

const Step4 = () => {
  const [school, setSchool] = useState('');
  const [degree, setDegree] = useState('');
  const [fieldOfStudy, setFieldOfStudy] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div className="bg-white p-8 flex flex-col lg:flex-row gap-8 rounded-lg border border-slate-200 shadow-md shadow-slate-200">
      <div className="flex flex-col flex-2/3 gap-8">
        <div>
          <div className="text-lg sm:text-xl font-bold">
            Let's talk about your education
          </div>
          <div className="text-slate-600 text-sm sm:text-base">
            School, university, or any relevant courses-details help employers
            understand your {``}{" "}
            <span className="bg-slate-200">background</span> better.
          </div>
        </div>
        <form className="flex flex-col sm:text-sm text-xs gap-4" action="">
          <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-full">
              <div>School or University</div>
              <div className="relative">
                <GlobeLock
                  size={18}
                  className="text-slate-400 absolute z-10 top-2 sm:top-2.5 left-2"
                />
                <input
                  name="school"
                  value={school}
                  onChange={(e) => {
                    setSchool(e.target.value);
                  }}
                  placeholder="e.g. Boston University"
                  className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div>Degree</div>
              <div className="relative">
                <GlobeLock
                  size={18}
                  className="text-slate-400 absolute z-10 top-2 sm:top-2.5 left-2"
                />
                <input
                  name="degree"
                  value={degree}
                  onChange={(e) => {
                    setDegree(e.target.value);
                  }}
                  placeholder="e.g. Bachelor's"
                  className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div>Field of Study</div>
            <div className="relative">
              <GlobeLock
                size={18}
                className="text-slate-400 absolute z-10 top-2.5 sm:top-3 left-2"
              />
              <input
                name="fieldOfStudy"
                value={fieldOfStudy}
                onChange={(e) => {
                  setFieldOfStudy(e.target.value);
                }}
                placeholder="e.g Computer Science"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-full">
              <div>Start Date</div>
              <input
                type="date"
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div>End Date (or expected)</div>
              <input
                type="date"
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <input type="checkbox" className="w-4 h-4 accent-slate-400" />
            <div className="text-slate-600">I currently work here</div>
          </div>

          <div className="flex flex-col gap-2">
            <div>Description / Achievements</div>
            <textarea
              name="description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}
              placeholder="Mention relevant coursework, honors, or extracurricular activities..."
              className="h-25 appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            ></textarea>
          </div>
        </form>
        <div className="flex gap-2 text-blue-500 items-center text-xs sm:text-sm">
          <CirclePlus size={16} />
          <div>Add Another Education</div>
        </div>
      </div>
      <div className="flex flex-col flex-1/3 gap-4">
        <div className="bg-blue-50 p-6 flex flex-col gap-4 rounded-lg">
          <div className="flex gap-2 items-center text-xs sm:text-sm">
            <Atom size={16} className="text-blue-500" />
            <div className="font-semibold">Quick Tip</div>
          </div>
          <div className="text-xs sm:text-sm text-slate-600">
            Listing your education isn't just about degrees. It shows your
            dedication and ability to learn. Don't forget to include
            certifications or bootcamps if they are relevant to the you want!
          </div>
          <div className="text-blue-500 text-xs sm:text-sm">
            Learn more about profile optimization
          </div>
        </div>
        <div className="flex gap-2 border border-slate-200 p-4 rounded-lg items-center">
          <div className="bg-slate-100 p-2 rounded-full text-slate-400">
            <Crown size={18} />
          </div>
          <div className="text-slate-400 text-[10px] sm:text-xs">
            <div className="font-semibold">Example High School</div>
            <div className="">Graduated 2018</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step4;
