import { Search, Wand } from "lucide-react";
import React, { useEffect, useState } from "react";

const Step3 = ({ updateCV, cvData }) => {
  const [skill, setSkill] = useState([]);
  const [language, setLanguage] = useState([]);

  useEffect(() => {
  if (cvData?.skills) {
    setSkill(cvData.skills);
  }
  if (cvData?.languages) {
    setLanguage(cvData.languages);
  }
}, []);

  useEffect(() => {
  updateCV("skills", skill);
  
}, [skill]);

useEffect(() => {
  updateCV("languages", language);
}, [language]);

  const skills = [
    { id: 1, name: "User Interface Design" },
    { id: 2, name: "Figma" },
    { id: 3, name: "CSS Tailwind" },
    { id: 4, name: "Photoshop" },
    { id: 5, name: "Linux" },
    { id: 6, name: "HTML" },
  ];

  const languages = [
    { id: 1, name: "English" },
    { id: 2, name: "China" },
    { id: 3, name: "Vietnam" },
    { id: 4, name: "Thai" },
    { id: 5, name: "Korean" },
  ];

  const updateskills = (name) => {
    setSkill((prev) => {
      if (prev.some((item) => item.name === name)) return prev;
      return [...prev, { name, level: 1 }];
    });    
  };

  const removeSkill = (name) => {
    setSkill((prev) => prev.filter((item) => item.name !== name));
  };

  const updateSkillLevel = (name, level) => {
    setSkill((prev) =>
      prev.map((item) => (item.name === name ? { ...item, level } : item)),
    );
  };

  const updatelanguages = (name) => {
    setLanguage((prev) => {
      if (prev.some((item) => item.name === name)) return prev;
      return [...prev, { name, level: "Fluent" }];
    });
  };

  const removeLanguage = (name) => {
    setLanguage((prev) => prev.filter((item) => item.name !== name));
  };

  const updateLanguageLevel = (name, level) => {
    setLanguage((prev) =>
      prev.map((item) => (item.name === name ? { ...item, level } : item)),
    );
  };

  // console.log("skill", skill);
  // console.log("language", language);
  console.log('datacv', cvData)
  return (
    <div className="bg-white p-8 flex flex-col gap-6 rounded-lg border border-slate-200 shadow-md shadow-slate-200">
      <div>
        <div className="text-lg sm:text-xl font-bold">
          What are you great at?
        </div>
        <div className="text-xs sm:text-sm text-slate-600">
          Add at least 5 skills to help employers find you faster. Don't worry,
          you can always change this later.
        </div>
      </div>
      <div className="relative">
        <Search
          size={18}
          className="absolute left-2 top-2 sm:top-3 z-10 text-slate-400"
        />
        <input
          placeholder="e.g. Project Management, React, Graphic Design..."
          className="appearance-none text-xs pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
      <div className="flex gap-4 flex-wrap">
        {skills.map((item) => (
          <div
            onClick={() => {
              updateskills(item.name);
            }}
            key={item.id}
            className={`cursor-pointer px-4 py-1 sm:py-2 rounded-full border text-xs
              ${
                skill.some(s => s.name === item.name)
                  ? "bg-slate-50 border-slate-400 text-slate-400"
                  : "bg-slate-100 border-slate-200"
              }
              `}
          >
            {item.name}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 text-xs">
        <div className="">SELECTED SKILLS</div>
        <div className="flex flex-wrap gap-4 text-blue-500">
          {skill.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 border px-4 py-1 rounded-full"
            >
              <div className="bg-blue-50 border-blue-200 border px-4 py-1 sm:py-2 rounded-full">
                {item.name}
                </div>
              <div className="space-x-1">
                <label>level</label>
              <select
                value={item.level}
                onChange={(e) => updateSkillLevel(item.name, e.target.value)}
                className="text-xs border rounded px-2 py-1"
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
                <option value={5}>5</option>

              </select>
              </div>
              <span
                onClick={() => removeSkill(item.name)}
                className="cursor-pointer text-red-500"
              >
                ✕
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-slate-200">
        <hr />
      </div>
      <div className="flex flex-col gap-4 text-xs">
        <div className="flex gap-2 items-center">
          <Wand size={20} className="text-blue-500" />
          <div className="">LANGUAGE</div>
        </div>
        <div className="flex flex-wrap gap-4">
          {languages.map((item) => (
            <div
              onClick={() => {
                updatelanguages(item.name);
              }}
              key={item.id}
              className={`cursor-pointer px-4 py-1 sm:py-2 rounded-full border text-xs
              ${
                language.some(l => l.name === item.name)
                  ? "bg-slate-50 border-slate-400 text-slate-400"
                  : "bg-slate-100 border-slate-200"
              }
              `}
            >
              {item.name}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 text-xs">
          <div className="">SELECTED LANGUAGES</div>
          <div className="flex flex-wrap gap-4 text-blue-500">
            {language.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 border px-4 py-1 rounded-full"
              >
                <div className="bg-blue-50 border-blue-200 border px-4 py-1 sm:py-2 rounded-full">
                {item.name}
                </div>
                <div className="space-x-1">
                <label>level</label>
                <select
                value={item.level}
                onChange={(e) => updateLanguageLevel(item.name, e.target.value)}
                className="text-xs border rounded px-2 py-1"
              >
                <option value="Fluent">Fluent</option>
                <option value="Native">Native</option>
              </select>
              </div>
                <div
                  onClick={() => {
                    removeLanguage(item.name);
                  }}
                  className="cursor-pointer text-red-500"
                >
                  x
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3;
