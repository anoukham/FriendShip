import {
  Atom,
  CirclePlus,
  Crown,
  FileSpreadsheet,
  GlobeLock,
  Hotel,
} from "lucide-react";
import React, { useState } from "react";

const Step4 = ({ updateCV, cvData }) => {
  const emptyEducation = {
    school: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
  };

  const [formdata, setFormData] = useState(emptyEducation);
  const [educations, setEducations] = useState(cvData.educations || []);

  const addJob = () => {
    if (!canAddEducation) return;

    const newEducations = [...educations, formdata];

    setEducations(newEducations);
    updateCV("education", newEducations);

    setFormData(emptyEducation);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const canAddEducation =
    formdata.school.trim() !== "" &&
    formdata.degree.trim() !== "" &&
    formdata.fieldOfStudy.trim() !== "" &&
    formdata.startDate !== "" &&
    (formdata.current || formdata.endDate !== "") &&
    formdata.description !== "";

  console.log("datacv", cvData);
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
        <div className="flex flex-col sm:text-sm text-xs gap-4">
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
                  value={formdata.school}
                  onChange={handleChange}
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
                  value={formdata.degree}
                  onChange={handleChange}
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
                value={formdata.fieldOfStudy}
                onChange={handleChange}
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
                name="startDate"
                value={formdata.startDate}
                onChange={handleChange}
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div>End Date (or expected)</div>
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
          <div className="flex gap-2 items-center">
            <input
              type="checkbox"
              name="current"
              checked={formdata.current}
              onChange={handleChange}
              className="w-4 h-4 accent-slate-400"
            />
            <div className="text-slate-600">I currently studying here</div>
          </div>

          <div className="flex flex-col gap-2">
            <div>Description / Achievements</div>
            <textarea
              name="description"
              value={formdata.description}
              onChange={(e) => {
                if (e.target.value.length <= 500) {
                  handleChange(e);
                }
              }}
              placeholder="Mention relevant coursework, honors, or extracurricular activities..."
              className="h-25 appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
            ></textarea>
            <div className="text-slate-600 flex justify-end">
              {formdata.description.length} / 500 characters
            </div>
          </div>
        </div>
        {!canAddEducation && (
            <p className="text-xs text-amber-400 text-center mt-1">
              Please complete all required fields to add a job
            </p>
          )}
        <button
          disabled={!canAddEducation}
          onClick={addJob}
          className={`flex justify-center text-xs sm:text-sm items-center gap-2 border py-2 rounded-lg
            ${
              canAddEducation
                ? "border-slate-300 text-blue-500 bg-slate-200 cursor-pointer"
                : "border-slate-200 text-slate-400 bg-slate-100 cursor-not-allowed"
            }
              `}
        >
          <CirclePlus size={18} />
          <div>Add Education</div>
        </button>
      </div>
      <div className="flex-1/3 space-y-4">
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
        <div className="flex flex-col gap-3">
          {educations.map((item, index) => (
            <div
              key={index}
              className="flex gap-4 border items-center border-slate-400 p-4 rounded-lg text-xs"
            >
              <div className=" h-fit bg-slate-200 p-2 rounded-full text-slate-600">
                <Crown size={18} />
              </div>
              <div className="space-y-1">
                <div className="font-semibold flex gap-2">
                  {item.school}
                  <div>
                    <Hotel size={16} />
                  </div>
                </div>
                <div className="text-slate-600 font-semibold flex gap-2 items-center">
                  {item.degree}
                  <div>
                    <FileSpreadsheet size={16} />
                  </div>
                </div>

                <div>{item.fieldOfStudy}</div>
                <div className="text-slate-400">
                  {item.startDate} - {item.current ? "Present" : item.endDate}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Step4;
