"use client";

import React, { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Step4 from "./components/Step4";
import Step5 from "./components/Step5";
import Step6 from "./components/Step6";
import { CircleCheck } from "lucide-react";
import Header from "@/components/general/Header";

const page = () => {
  const [step, setStep] = useState(1);
  const [cvData, setCvData] = useState({
 
  firstName: "",
  lastName: "",
  currentJobTitle: "",
  phone: "",
  location: "",
  email: "",
  aboutMe: "",

  experiences: [],

  educations: [],

  skills: [],

  languages: [],

  employment: "",
  WorkStyle: "",
  preferredLocation: "",
  salary: {},
});


  const updateCV = (name, value) => {
  setCvData(prev => ({
    ...prev,
    [name]: value
  }));
};

  
  return (
    <div className="bg-gray-50 h-full w-full">
      <Header />
      <div className="container pt-[calc(40px+40px)] mx-auto flex flex-col sm:justify-center px-4">
          <div className="flex justify-between text-sm">
            <div>Job Preferences</div>
            <div>Step {step} of 6</div>
          </div>
          <div className="bg-slate-200 h-2 rounded-full my-2 mx-2 sm:mx-0">
            <div
              className={`bg-blue-500 h-2 rounded-full transition-all duration-300
                ${step === 1 && "w-1/6"}
                ${step === 2 && "w-2/6"}
                ${step === 3 && "w-3/6"}
                ${step === 4 && "w-4/6"}
                ${step === 5 && "w-5/6"}
                ${step === 6 && "w-full"}
              `}
            />
          </div>

          <div className="grid grid-cols-6 text-xs mb-8">
            {[
              "Basics",
              "Experience",
              "Skills",
              "Education",
              "Preferences",
              "Review",
            ].map((label, index) => (
              <div
                key={label}
                className={`text-center ${
                  step > index + 1
                    ? "text-blue-500"
                    : step === index + 1
                      ? "text-blue-600 font-semibold"
                      : "text-slate-400"
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          <div className="w-full">
            {step === 1 && <Step1 updateCV={updateCV} cvData={cvData}/>}
            {step === 2 && <Step2 updateCV={updateCV} cvData={cvData}/>}
            {step === 3 && <Step3 updateCV={updateCV} cvData={cvData}/>}
            {step === 4 && <Step4 updateCV={updateCV} cvData={cvData}/>}
            {step === 5 && <Step5 updateCV={updateCV} cvData={cvData}/>} 
            {step === 6 && <Step6 updateCV={updateCV} cvData={cvData}/>}
          </div>

          <div className="flex justify-between py-8">
            <button
              onClick={() => {
                setStep(step - 1);
              }}
              disabled={step === 1}
              className="cursor-pointer text-xs sm:text-sm text-slate-600 disabled:opacity-40"
            >
              ← Back
            </button>

            <button
              onClick={() => setStep(step + 1)}
              className="cursor-pointer text-white text-xs sm:text-sm bg-blue-500 px-6 py-2 rounded-lg flex items-center gap-2"
            >
              {step < 6 ? (
                <>
                  <span>Next ￫</span>
                </>
              ) : (
                <>
                  <span>Submit Profile</span>
                  <CircleCheck size={18} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
  );
};

export default page;
