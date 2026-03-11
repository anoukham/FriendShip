import {
  Atom,
  CirclePlus,
  Crown,
  FileSpreadsheet,
  GlobeLock,
  Hotel,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { setCloseModalEditCVEducation } from "@/store/slices/configSlice";
import { useDispatch } from "react-redux";

const ModalEducation = ({ setForm, form, checkDirty }) => {
  const emptyEducation = {
    school: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
  };

  const dispatch = useDispatch();
  const [formdata, setFormData] = useState(emptyEducation);
  const [editIndex, setEditIndex] = useState(null);

  const educations = form.education || [];

  //   const addJob = () => {
  //     if (!canAddEducation) return;

  //     const newEducations = [...educations, formdata];

  //     setEducations(newEducations);
  //     setForm(newEducations);

  //     setFormData(emptyEducation);
  //   };

  const toDateInputValue = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  const handleEdit = (index) => {
    const item = educations[index];

    setEditIndex(index);
    setFormData({
      ...item,
      startDate: toDateInputValue(item.startDate),
      endDate: toDateInputValue(item.endDate),
    });
  };

  const handleDelete = (index) => {
    if (!confirm("confirm?")) return;

    const updated = educations.filter((_, i) => i !== index);
    const newData = {
      ...form,
      education: updated,
    };

    setForm(newData);
    checkDirty(newData);

    if (editIndex === index) {
      setFormData(emptyEducation);
      setEditIndex(null);
    }
  };

  const handleSave = () => {
    let updated;
    if (!canAddEducation) return;

    if (editIndex === null) {
      // ➕ ADD
      updated = [...educations, formdata];
    } else {
      // ✏️ EDIT
      updated = educations.map((item, index) =>
        index === editIndex ? formdata : item,
      );
    }

    const newData = {
      ...form,
      education: updated,
    };

    setForm(newData);
    checkDirty(newData);
    setFormData(emptyEducation);
    setEditIndex(null);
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

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="absolute py-2 z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white h-full w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between">
          <div className="font-semibold">Edit Education</div>
          <div>
            <X
              onClick={() => {
                dispatch(setCloseModalEditCVEducation());
              }}
              className="cursor-pointer"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 flex-1 overflow-y-auto">
          <div className="flex gap-3 bg-gray-100 px-2 py-4">
            {educations.map((item, index) => (
              <div
                key={index}
                className="relative flex w-fit border bg-white p-3 rounded-lg text-xs"
              >
                <div className="flex items-center gap-2">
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
          <div className="flex flex-col sm:text-sm text-xs gap-4 ">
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
                // onChange={handleChange}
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
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={!canAddEducation}
            className={`px-4 py-2 rounded text-white
            ${
              canAddEducation
              ? "bg-blue-500 cursor-pointer"
              : "bg-slate-300 cursor-not-allowed"
            }
          `}
          >
            {editIndex === null ? "Add Education" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalEducation;
