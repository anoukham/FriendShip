import {
  Atom,
  BriefcaseBusiness,
  CirclePlus,
  Crown,
  FlameKindling,
  Hotel,
  IdCard,
  IdCardLanyard,
  MapPin,
  Timer,
} from "lucide-react";
import React, { useState } from "react";

const Step2 = ({ updateCV, cvData }) => {
  const emptyExperience = {
    jobTitle: "",
    company: "",
    // employment: "",
    position: '',
    location:"",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
    notwork: false,
  };

  const [formdata, setFormData] = useState(emptyExperience);
  const [experiences, setExperiences] = useState(cvData.experiences || []);

  const addJob = () => {
    if (!canAddJob) return;

    const newExperiences = [...experiences, formdata];

    setExperiences(newExperiences);
    updateCV("experience", newExperiences);

    setFormData(emptyExperience);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNotWork = (e) => {
    const checked = e.target.checked;

    setFormData((prev) => ({
      ...prev,
      notwork: checked,
    }));

    if (checked) {
      setExperiences([]);
      updateCV("experience", null);
    }
  };

  const canAddJob =
    !formdata.notwork &&
    formdata.jobTitle.trim() !== "" &&
    formdata.company.trim() !== "" &&
    formdata.employment !== "" &&
    formdata.startDate !== "" &&
    (formdata.current || formdata.endDate !== "");

  console.log("datacv", cvData);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col sm:gap-2">
        <div className="text-lg sm:text-xl font-bold">
          Let's talk about your history
        </div>
        <span className="text-xs sm:text-sm text-slate-600">
          Tell us where you've worked. Don't worry if you don't have a lot of
          expertence yet-every bit counts!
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
        <div className="text-blue-500 whitespace-nowrap text-xs sm:text-sm cursor-pointer">
          X Dismiss
        </div>
      </div>
      <div className="flex gap-4">
        <div
          className={`bg-white text-sm p-4 sm:p-8 pb-12 flex-2/3 flex flex-col gap-4 
          border border-slate-200 rounded-lg shadow-md shadow-slate-200
          ${formdata.notwork ? "opacity-50 pointer-events-none" : ""}`}
        >
          <div className="flex justify-between gap-4">
          <div className="w-full flex flex-col gap-2">
            <div>Job Title</div>
            <input
              name="jobTitle"
              value={formdata.jobTitle}
              onChange={handleChange}
              placeholder="e.g.Retail Associate"
              className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            />
          </div>
          <div className="w-full flex flex-col gap-2">
              <div>Company / Employer</div>
              <input
                name="company"
                value={formdata.company}
                onChange={handleChange}
                placeholder="e.g. Starbucks"
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
          </div>
          <div className="flex justify-between gap-4">
            <div className="w-full flex flex-col gap-2">
              <div>Position</div>
              <input
                name="position"
                value={formdata.position}
                onChange={handleChange}
                placeholder="e.g. Senior Developer"
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="w-full flex flex-col gap-2">
              {/* <div>Employment Type</div>
              <select
                name="employment"
                value={formdata.employment}
                onChange={handleChange}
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
              </select> */}
              <div>Location</div>
              <input
                name="location"
                value={formdata.location}
                onChange={handleChange}
                placeholder="e.g. Vientiane"
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div> 
          </div>
          <div className="flex justify-between gap-4">
            <div className="w-full flex flex-col gap-2">
              <div>Start Date</div>
              <input
                type="date"
                name="startDate"
                value={formdata.startDate}
                onChange={handleChange}
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="w-full flex flex-col gap-2">
              <div>End Date</div>
              <input
                type="date"
                name="endDate"
                value={formdata.endDate}
                onChange={handleChange}
                disabled={formdata.current}
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <input
              type="checkbox"
              name="current"
              checked={formdata.current}
              onChange={handleChange}
              className="w-4 h-4 accent-slate-500"
            />
            <div>I currently work here</div>
          </div>
          <div className="flex flex-col gap-2">
            <div>Description</div>
            <textarea
              name="description"
              value={formdata.description}
              onChange={(e) => {
                if (e.target.value.length <= 500) {
                  handleChange(e);
                }
              }}
              placeholder="Describe your main responsibilities and achievements..."
              className="h-30 appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            ></textarea>
            <div className="text-slate-600 flex justify-end">
              {formdata.description.length} / 500 characters
            </div>
          </div>
          {!canAddJob && !formdata.notwork && (
            <p className="text-xs text-amber-400 text-center mt-1">
              Please complete all required fields to add a job
            </p>
          )}
          <button
            disabled={!canAddJob}
            onClick={addJob}
            className={`flex justify-center text-xs sm:text-sm items-center gap-2 border py-2 rounded-lg
            ${
              canAddJob
                ? "border-slate-300 text-blue-500 bg-slate-200 cursor-pointer"
                : "border-slate-200 text-slate-400 bg-slate-100 cursor-not-allowed"
            }
              `}
          >
            <CirclePlus size={18} />
            <div>Add Job</div>
          </button>
        </div>
        <div className="flex flex-col h-fit flex-1/3 gap-4 bg-white p-8 border border-slate-200 rounded-lg shadow-md shadow-slate-200">
          <div className="flex flex-col gap-3">
            {experiences.map((item, index) => (
              <div
                key={index}
                className="border border-slate-300 p-4 rounded-lg text-xs flex gap-4 items-center"
              >
                <div className="bg-slate-300 p-2 rounded-full">
                  <BriefcaseBusiness />
                </div>
                <div className="space-y-1">
                  <div className="font-semibold flex gap-2 items-center">
                    {item.jobTitle}
                    <div>
                      <IdCard size={16} />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex gap-2 items-center">
                    {item.company}
                    <div>
                      <Hotel size={16} />
                    </div>
                    </div>
                    <div className="flex gap-2 items-center">
                    {item.location}
                    <div>
                      <MapPin size={16} />
                    </div>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    {item.position}
                  </div>
                  <div className="text-slate-600">
                    {item.startDate} - {item.current ? "Present" : item.endDate}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex gap-4">
        <input
          type="checkbox"
          name="notwork"
          checked={formdata.notwork}
          onChange={handleNotWork}
          className="bg-slate-100 w-4"
        />
        <div className="text-sm">I don't have any work experience yet</div>
      </div>
      <div className="text-slate-200 pt-8">
        <hr />
      </div>
    </div>
  );
};

export default Step2;
