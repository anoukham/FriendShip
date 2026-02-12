import {
  BriefcaseBusiness,
  CirclePlus,
  Hotel,
  IdCard,
  MapPin,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { setCloseModalEditCVExperience } from "@/store/slices/configSlice";
import { useDispatch } from "react-redux";

const ModalWorkExperience = ({ setForm, form, checkDirty }) => {
  const dispatch = useDispatch();
  const emptyExperience = {
    jobTitle: "",
    company: "",
    position: "",
    location: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
  };

  const [formdata, setFormData] = useState(emptyExperience);
  const [editIndex, setEditIndex] = useState(null);

  const experiences = form.experience || [];

  const toDateInputValue = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().split("T")[0];
  };

  const handleEdit = (index) => {
    const item = experiences[index];
    setEditIndex(index);
    setFormData({
      ...item,
      startDate: toDateInputValue(item.startDate),
      endDate: toDateInputValue(item.endDate),
    });
  };

  const handleDelete = (index) => {
    if (!confirm("Delete this job?")) return;

    const updated = experiences.filter((_, i) => i !== index);

    const newData = {
      ...form,
      experience: updated,
    };

    setForm(newData);
    checkDirty(newData);

    if (editIndex === index) {
      setFormData(emptyExperience);
      setEditIndex(null);
    }
  };

  const handleSave = () => {
    let updated;
    if (!canAddJob) return;

    if (editIndex === null) {
      updated = [...experiences, formdata];
    } else {
      updated = experiences.map((item, index) =>
        index === editIndex ? formdata : item,
      );
    }

    const newData = {
      ...form,
      experience: updated,
    };

    setForm(newData);
    checkDirty(newData); 

    setFormData(emptyExperience);
    setEditIndex(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const canAddJob =
    formdata.jobTitle.trim() !== "" &&
    formdata.company.trim() !== "" &&
    formdata.employment !== "" &&
    formdata.startDate !== "" &&
    (formdata.current || formdata.endDate !== "");


  return (
    <div className="absolute inset-0 py-2 bg-black/40 flex justify-center items-center z-10">
      <div className="bg-white h-full w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="font-semibold">Edit Work Experience</h1>
          <X
            onClick={() => {
              dispatch(setCloseModalEditCVExperience());
            }}
            className="cursor-pointer"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {/* LIST */}
          <div className="flex gap-3 bg-gray-100 px-2 py-4 overflow-x-auto">
            {experiences.map((item, index) => (
              <div
                key={index}
                className="relative flex border bg-white p-3 rounded-lg text-xs min-w-[260px]"
              >
                <div className="flex gap-2">
                  <div className="bg-slate-200 p-2 rounded-full">
                    <BriefcaseBusiness size={18} />
                  </div>
                  <div>
                    <div className="font-semibold">{item.jobTitle}</div>
                    <div className="text-slate-600">{item.company}</div>
                    <div className="text-slate-600 text-xs">
                      {formatDate(item.startDate)} -{" "}
                      {item.current ? "Present" : formatDate(item.endDate)}
                    </div>
                  </div>
                </div>

                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="cursor-pointer"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="cursor-pointer"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* FORM */}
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
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={!canAddJob}
            className={`px-4 py-2 rounded text-white
            ${
              canAddJob
              ? "bg-blue-500 cursor-pointer"
              : "bg-slate-300 cursor-not-allowed"
            }
          `}
          >
            {editIndex === null ? "Add Experience" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalWorkExperience;
