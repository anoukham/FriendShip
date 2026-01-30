import { CirclePlus, FlameKindling } from "lucide-react";
import React, { useState } from "react";

const Step2 = () => {
  const [jobTitle, setJobTitle] = useState();
  const [company, setCompany] = useState();
  const [employment, setEmployment] = useState();
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [current, setCurrent] = useState();
  const [description, setDescription] = useState();

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col sm:gap-2">
        <div className="text-lg sm:text-xl font-bold">
          Let's talk about your history
        </div>
        <span className="text-xs sm:text-sm text-slate-600">
          Tell us where you've worked. Don't worry if you don't have a lot of
          expertence yet- <br /> every bit counts!
        </span>
      </div>
      <div className="flex justify-between bg-blue-50 px-2 sm:px-8 py-4 rounded-lg border border-blue-100 items-center mb-4 shadow-md shadow-slate-200">
        <div className="flex items-center gap-4">
          <div className="text-blue-500">
            <FlameKindling size={22} />
          </div>
          <div className="text-xs sm:text-sm">
            <div className="font-semibold">
              Quick Tip: Focus on achievements
            </div>
            <div className="text-slate-600">
              Try to list specific things you accomplished rather than just your
              daily duties.
            </div>
          </div>
        </div>
        <div className="text-blue-500 whitespace-nowrap text-xs sm:text-sm">
          X Dismiss
        </div>
      </div>
      <form
        className="bg-white text-sm p-4 sm:p-8 pb-12 flex flex-col gap-4 border border-slate-200 rounded-lg shadow-md shadow-slate-200"
        action=""
      >
        <div className="flex flex-col gap-2">
          <div>Job Title</div>
          <input
            name="jobTitle"
            value={jobTitle}
            onChange={(e) => {
              setJobTitle(e.target.value);
            }}
            placeholder="e.g.Retail Associate"
            className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
          />
        </div>
        <div className="flex justify-between gap-4">
          <div className="w-full flex flex-col gap-2">
            <div>Company / Employer</div>
            <input
              name="company"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
              }}
              placeholder="e.g. Starbucks"
              className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <div>Employment Type</div>
            <select
              defaultValue=""
              className="bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            >
              <option value="" disabled>
                Select employment type
              </option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="freelance">Freelance</option>
              <option value="internship">Internship</option>
            </select>
          </div>
        </div>
        <div className="flex justify-between gap-4">
          <div className="w-full flex flex-col gap-2">
            <div>Start Date</div>
            <input
              type="date"
              className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <div>End Date</div>
            <input
              type="date"
              className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            />
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <input type="checkbox" className="w-4 h-4 accent-slate-500" />
          <div>I currently work here</div>
        </div>
        <div className="flex flex-col gap-2">
          <div>Description</div>
          <textarea
            placeholder="Describe your main responsibilities and achievements..."
            className="h-30 appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
          ></textarea>
          <div className="text-slate-600 flex justify-end">
            0 / 500 characters
          </div>
        </div>
      </form>
      <div className="flex justify-center text-xs sm:text-sm items-center gap-2 border py-2 border-dashed border-slate-300 rounded-lg text-blue-500">
        <CirclePlus size={18} />
        <div>Add Another Position</div>
      </div>
      <div className="flex gap-4">
        <input type="checkbox" className="bg-slate-100 w-4" />
        <div className="text-sm">I don't have any work experience yet</div>
      </div>
      <div className="text-slate-200 pt-8">
        <hr />
      </div>
    </div>
  );
};

export default Step2;
