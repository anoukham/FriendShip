import { CirclePlus } from "lucide-react";
import React, { useState } from "react";

const Step7 = ({ updateCV, cvData }) => {
    const cetificate = {
    name: "",
    organization: "",
    year: 0,
    url: "",
    // notCetificate: false,
  };

  const project = {
    name: "",
    role: "",
    description: '',
    url:"",
    startDate: "",
    endDate: "",
    // notProject: false,
  };

  const [formdataCetificate, setFormDataCetificate] = useState(cetificate);
  const [cetificates, setCetificates] = useState(cvData.certificates || []);
  const [formdataProject, setFormDataProject] = useState(project);
  const [projects, setProjects] = useState(cvData.projects || []);


  const addCetificate = () => {
    // if (!canAddJob) return;

    const newCetificate = [...cetificates, formdataCetificate];

    setCetificates(newCetificate);
    updateCV("certificates", newCetificate);

    setFormDataCetificate(cetificate);
  };

  const handleChangecertificates = (e) => {
    const { name, value, type, checked } = e.target;

    setFormDataCetificate((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNotCetificate = (e) => {
    const checked = e.target.checked;

    setFormDataCetificate((prev) => ({
      ...prev,
      notCetificate: checked,
    }));

    if (checked) {
      setCetificates([]);
      updateCV("certificates", null);
    }
  };


  const addProject = () => {
    // if (!canAddJob) return;

    const newProject = [...projects, formdataProject];

    setProjects(newProject);
    updateCV("projects", newProject);

    setFormDataProject(project);
  };

  const handleChangeProject = (e) => {
    const { name, value, type, checked } = e.target;

    setFormDataProject((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNotProject = (e) => {
    const checked = e.target.checked;

    setFormDataProject((prev) => ({
      ...prev,
      notProject: checked,
    }));

    if (checked) {
      setProjects([]);
      updateCV("projects", null);
    }
  };


  console.log('cvdata', cvData)
  return (
    <div className="space-y-8">
      <div className="flex gap-8">
        <div className="bg-white p-8 flex-2/3 flex flex-col gap-6 rounded-lg border border-slate-200 shadow-md shadow-slate-200">
          <div className="text-lg sm:text-xl font-bold">certificate</div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <div>Name</div>
              <input
                name="name"
                  value={formdataCetificate.name}
                  onChange={handleChangecertificates}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2">
              <div>organization</div>
              <input
                name="organization"
                  value={formdataCetificate.organization}
                  onChange={handleChangecertificates}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2">
              <div>year</div>
              <input
              type="number"
                name="year"
                  value={formdataCetificate.year}
                  onChange={handleChangecertificates}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2">
              <div>url</div>
              <input
                name="url"
                  value={formdataCetificate.url}
                  onChange={handleChangecertificates}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex gap-4 items-center">
              <input
                type="checkbox"
                name="notCetificate"
                checked={formdataCetificate.notCetificate}
                onChange={handleNotCetificate}
                className="bg-slate-100 w-4"
              />
              <div className="text-sm">
                I don't have any certificate
              </div>
            </div>
            <button
              //   disabled={!canAddEducation}
                onClick={addCetificate}
              className={`flex justify-center text-xs sm:text-sm items-center gap-2 border py-2 rounded-lg
           
              `}
            >
              <CirclePlus size={18} />
              <div>Add Education</div>
            </button>
          </div>
        </div>
        <div className="flex-1/3 bg-white p-8 flex flex-col gap-6 rounded-lg border border-slate-200 shadow-md shadow-slate-200"></div>
      </div>

      {/*  */}

      <div className="flex gap-8">
        <div className="bg-white p-8 flex-2/3 flex flex-col gap-6 rounded-lg border border-slate-200 shadow-md shadow-slate-200">
          <div className="text-lg sm:text-xl font-bold">projects</div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <div>Name</div>
              <input
                name="name"
                  value={formdataProject.name}
                  onChange={handleChangeProject}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2">
              <div>role</div>
              <input
                name="role"
                  value={formdataProject.role}
                  onChange={handleChangeProject}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2">
              <div>description</div>
              <input
                name="description"
                  value={formdataProject.description}
                  onChange={handleChangeProject}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-2">
              <div>url</div>
              <input
                name="url"
                  value={formdataProject.url}
                  onChange={handleChangeProject}
                placeholder="e.g. Boston University"
                className="appearance-none pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div>Start Date</div>
              <input
                type="date"
                name="startDate"
                value={formdataProject.startDate}
                onChange={handleChangeProject}
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div>End Date (or expected)</div>
              <input
                type="date"
                name="endDate"
                value={formdataProject.endDate}
                onChange={handleChangeProject}
                className="appearance-none bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
              />
            </div>
            <div className="flex gap-4 items-center">
              <input
                type="checkbox"
                name="notProject"
                checked={formdataProject.notProject}
                onChange={handleNotProject}
                className="bg-slate-100 w-4"
              />
              <div className="text-sm">
                I don't have any project
              </div>
            </div>
            <button
              //   disabled={!canAddEducation}
                onClick={addProject}
              className={`flex justify-center text-xs sm:text-sm items-center gap-2 border py-2 rounded-lg
           
              `}
            >
              <CirclePlus size={18} />
              <div>Add Education</div>
            </button>
          </div>
        </div>
        <div className="flex-1/3 bg-white p-8 flex flex-col gap-6 rounded-lg border border-slate-200 shadow-md shadow-slate-200"></div>
      </div>
    </div>
  );
};

export default Step7;
